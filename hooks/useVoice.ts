
import { useState, useCallback, useEffect, useRef } from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import { synthesizeSpeech } from '../services/geminiService';

/**
 * MANUAL BASE64 DECODER
 * Required by Gemini API guidelines to convert raw strings to byte arrays.
 */
function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

/**
 * MANUAL PCM DECODER
 * Gemini Neural TTS returns raw 16-bit PCM data. 
 * Browser native decodeAudioData will fail as there are no headers.
 */
async function decodePCM(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number = 24000,
  numChannels: number = 1,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      // Normalize Int16 range [-32768, 32767] to Float32 range [-1.0, 1.0]
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const useVoice = () => {
  const [isNarrating, setIsNarrating] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isNeuralLoading, setIsNeuralLoading] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const { language } = useTranslation();

  const stop = useCallback(() => {
    // Terminate browser-native speech
    window.speechSynthesis.cancel();
    
    // Terminate Neural PCM playback
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.stop();
      } catch (e) {
        // Source might already be stopped
      }
      sourceNodeRef.current = null;
    }
    
    setIsNarrating(false);
  }, []);

  const startListening = useCallback((onResult: (text: string) => void) => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech recognition not supported in this browser.");
      return;
    }

    if (recognitionRef.current) {
       recognitionRef.current.stop();
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = language.toLowerCase();
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      onResult(text);
    };

    recognition.start();
  }, [language]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, []);

  const speak = useCallback(async (text: string) => {
    stop();
    
    if (!text) return;

    // STEP 1: Attempt Gemini Neural TTS (High Fidelity)
    if (process.env.API_KEY) {
      setIsNeuralLoading(true);
      try {
        const base64Audio = await synthesizeSpeech(text);
        if (base64Audio) {
          if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
          }
          
          const audioData = decodeBase64(base64Audio);
          const buffer = await decodePCM(audioData, audioContextRef.current);
          
          const source = audioContextRef.current.createBufferSource();
          source.buffer = buffer;
          source.connect(audioContextRef.current.destination);
          
          source.onended = () => setIsNarrating(false);
          sourceNodeRef.current = source;
          
          setIsNarrating(true);
          source.start();
          setIsNeuralLoading(false);
          return; // Neural TTS successful, exit speak function
        }
      } catch (err) {
        // Specifically addressing the "Neural synthesis failed" resiliently
        console.error("Neural TTS Engine failed. Reverting to Browser Native Speech Synthesis.", err);
      } finally {
        setIsNeuralLoading(false);
      }
    }

    // STEP 2: Fallback to Browser Native TTS (Standard Fidelity)
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const langCode = language.toLowerCase();
    
    const preferred = voices.find(v => 
      v.lang.startsWith(langCode) && 
      (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Premium'))
    ) || voices.find(v => v.lang.startsWith(langCode)) || voices[0];

    if (preferred) utterance.voice = preferred;

    utterance.onstart = () => setIsNarrating(true);
    utterance.onend = () => setIsNarrating(false);
    utterance.onerror = () => setIsNarrating(false);

    window.speechSynthesis.speak(utterance);
  }, [language, stop]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (recognitionRef.current) recognitionRef.current.stop();
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  return { speak, stop, isNarrating, startListening, stopListening, isListening, isNeuralLoading };
};
