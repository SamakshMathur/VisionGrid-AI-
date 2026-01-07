import React, { useEffect, useState } from 'react';
import { Play, Pause, Square } from 'lucide-react';

interface VoiceNarratorProps {
  text: string;
}

const VoiceNarrator: React.FC<VoiceNarratorProps> = ({ text }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speech, setSpeech] = useState<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (text) {
      window.speechSynthesis.cancel(); // Clear previous
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.1;
      utterance.pitch = 1;
      
      // Try to select a good voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.name.includes('Google US English')) || voices[0];
      if (preferredVoice) utterance.voice = preferredVoice;

      utterance.onend = () => setIsPlaying(false);
      setSpeech(utterance);
    }
  }, [text]);

  const togglePlay = () => {
    if (!speech) return;
    
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      window.speechSynthesis.speak(speech);
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button 
        onClick={togglePlay}
        className={`flex items-center gap-2 px-4 py-3 rounded-full font-semibold shadow-lg transition-all ${
          isPlaying 
            ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' 
            : 'bg-cyan-500 hover:bg-cyan-600 text-white'
        }`}
      >
        {isPlaying ? <Square className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
        {isPlaying ? 'Stop Narration' : 'Narrate Insights'}
      </button>
    </div>
  );
};

export default VoiceNarrator;
