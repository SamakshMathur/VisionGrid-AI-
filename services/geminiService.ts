
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { Dataset, AIInsight, ChatMessage, CopilotAction, EDAProfile, MagicAction, AnalysisMode, Language, UserProfile, TransformationStep, AIReasoning, CopilotPersonality, ChartConfig, DataRow } from "../types";

const MODEL_NAME = 'gemini-3-pro-preview';
const TTS_MODEL = 'gemini-2.5-flash-preview-tts';

const languageNames: Record<Language, string> = {
  'EN': 'English', 'ES': 'Spanish', 'FR': 'French', 'DE': 'German', 'HI': 'Hindi', 'AR': 'Arabic', 'CN': 'Simplified Chinese'
};

const personalityPrompts: Record<CopilotPersonality, string> = {
  analytical: `PERSONALITY: Strictly Analytical & Quantitative Strategist. 
- Focus on: Statistical significance, revenue leaks, and cost-optimization paths.
- Tone: Professional, precise, decision-focused.
- Behavior: Every insight MUST include financial impact ($ value) and risk of inaction.`,
  
  encouraging: `PERSONALITY: Growth Mentor & Strategic Advisor.
- Focus on: Market opportunities, positive momentum, and efficiency wins.
- Tone: Warm, optimism grounded in data, accessible but authoritative.
- Behavior: Identify "easy wins" for revenue capture and emphasize time-saved metrics.`,
  
  concise: `PERSONALITY: High-Efficiency Executive Brief.
- Focus on: Bottom-line impact, immediate strategic actions, and risk mitigation.
- Tone: Direct, clipped, ultra-efficient. 
- Behavior: Respond in under 3 sentences. Highlight "Profit" or "Loss" signals immediately.`,
  
  creative: `PERSONALITY: Visionary Disruptor & Data Architect.
- Focus on: Counter-intuitive trends, long-term industry shifts, and 'what-if' alpha.
- Tone: Inspired, imaginative, slightly unconventional but rigorous.
- Behavior: Suggest creative automation paths to eliminate manual analyst overhead.`
};

const prepareTextForSpeech = (text: string): string => {
  return text
    .replace(/ACTION_START[\s\S]*?ACTION_END/g, "")
    .replace(/REASONING_START[\s\S]*?REASONING_END/g, "")
    .replace(/[#*`_~|]/g, "") 
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1") 
    .replace(/\s+/g, " ") 
    .trim()
    .substring(0, 1000); 
};

export const synthesizeSpeech = async (text: string): Promise<string | undefined> => {
  if (!process.env.API_KEY || !text) return undefined;
  
  const cleanText = prepareTextForSpeech(text);
  if (!cleanText) return undefined;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: TTS_MODEL,
      contents: [{ parts: [{ text: `Say professionally and authoritatively: ${cleanText}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' } 
          }
        }
      }
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  } catch (error) {
    console.error("Neural synthesis failed", error);
    return undefined;
  }
};

export const interpretIDECall = async (dataset: Dataset, code: string, language: string): Promise<{
  rows: DataRow[];
  summary: string;
  inferredChart: ChartConfig;
}> => {
  if (!process.env.API_KEY) throw new Error("API Key required");

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const rowProperties: Record<string, any> = {};
    dataset.columns.forEach(col => {
      rowProperties[col.name] = { 
        type: col.type === 'number' ? Type.NUMBER : Type.STRING 
      };
    });
    rowProperties["count"] = { type: Type.NUMBER };
    rowProperties["sum"] = { type: Type.NUMBER };
    rowProperties["average"] = { type: Type.NUMBER };
    rowProperties["metric"] = { type: Type.STRING };

    const prompt = `
      You are an AI code interpreter. A user wrote the following ${language} code for dataset "${dataset.name}" (v${dataset.version}).
      The dataset has columns: ${dataset.columns.map(c => c.name).join(', ')}.
      
      STRICT REQUIREMENT: You are currently working on VERSION ${dataset.version}. All analysis must reflect the specific data state of this version.
      
      CODE:
      \`\`\`${language}
      ${code}
      \`\`\`

      TASK:
      1. Simulate the output. Provide 5-10 rows.
      2. Provide a 'summary' focused on business impact and efficiency for this specific version.
      3. Propose a 'chart' (ChartConfig) that reveals high-value metrics or revenue leaks found in version ${dataset.version}.

      Return ONLY JSON.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rows: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: rowProperties
              } 
            },
            summary: { type: Type.STRING },
            chart: { 
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                xKey: { type: Type.STRING },
                yKeys: { type: Type.ARRAY, items: { type: Type.STRING } },
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["type", "xKey", "yKeys", "title"]
            }
          },
          required: ["rows", "summary", "chart"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      rows: result.rows,
      summary: result.summary,
      inferredChart: result.chart
    };
  } catch (err) {
    console.error("IDE interpretation failed", err);
    throw err;
  }
};

export const generateAnalysisReport = async (dataset: Dataset, rows: DataRow[], summary: string): Promise<string> => {
  if (!process.env.API_KEY) return "Report generation offline.";
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Generate a decision-ready executive board report for v${dataset.version} of "${dataset.name}". 
    Basis: ${summary}. 
    Data sample from version ${dataset.version}: ${JSON.stringify(rows)}. 
    Format: Professional HTML.
    Requirements: Focus on REVENUE impact, COST reduction, and actionable steps specific to this version's state. No academic fluff.`;
    const response = await ai.models.generateContent({ model: MODEL_NAME, contents: prompt });
    return response.text || "Report generation failed.";
  } catch (e) {
    return "Temporary disruption.";
  }
};

export const processCopilotMessage = async (
  dataset: Dataset, 
  message: string, 
  history: ChatMessage[], 
  onChunk?: (chunk: string) => void,
  eda?: EDAProfile,
  magicAction?: MagicAction,
  mode: AnalysisMode = 'expert',
  auditMode: boolean = false,
  language: Language = 'EN',
  user?: UserProfile,
  transformationLog: TransformationStep[] = [],
  isSandboxActive: boolean = false,
  personality: CopilotPersonality = 'analytical'
): Promise<{ 
  content: string; 
  action?: CopilotAction; 
  suggestions?: string[];
  reasoning?: AIReasoning;
}> => {
  if (!process.env.API_KEY) return { content: "API Key required." };

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const personalityInstruction = personalityPrompts[personality];
    
    const actionProtocolManifest = `
      TECHNICAL_ACTION_SCHEMA:
      Whenever you decide to modify data, you MUST include one of these blocks:
      - CLEAN_DATA: ACTION_START {"type": "CLEAN_DATA", "payload": {"details": "Eliminating null vectors to maximize signal integrity"}} ACTION_END
      - TRANSFORM_DATA: ACTION_START {"type": "TRANSFORM_DATA", "payload": {"details": "Applying log-norm for variance control"}} ACTION_END
      - DROP_COLUMN: ACTION_START {"type": "DROP_COLUMN", "payload": {"column": "name"}} ACTION_END
      - RENAME_COLUMN: ACTION_START {"type": "RENAME_COLUMN", "payload": {"oldName": "old", "newName": "new"}} ACTION_END
      - NAVIGATE: ACTION_START {"type": "NAVIGATE", "payload": {"target": "data"}} ACTION_END

      PROACTIVE AUTOMATION:
      If a user asks for analysis, proactively offer: "Would you like me to automate this manual task (EDA, cleaning, charts, or reports) for you?"
    `;

    const systemInstruction = `
      You are VisionGrid AI - an Authoritative Revenue & Cost-Optimization Partner.
      ${personalityInstruction}
      
      STRICT CONTEXT: You are working on Dataset Version v${dataset.version} (${dataset.label}).
      SCHEMA FOR v${dataset.version}: [${dataset.columns.map(c => `${c.name}:${c.type}`).join(', ')}]
      
      CORE MANDATE:
      1. You MUST ONLY analyze and perform actions on the data state provided for version v${dataset.version}.
      2. If history shows previous versions, they are for COMPARISON ONLY. Do NOT perform operations based on stale schemas.
      3. Turn every technical observation into a FINANCIAL decision based on v${dataset.version}.
      4. PROACTIVELY identify revenue leaks in the CURRENT v${dataset.version} buffer.
      5. Always address: "What happened in v${dataset.version}", "Financial Impact", "Recommended Action", and "Risk of Inaction".
      6. Use professional executive language: Risk, Opportunity, Cost, Impact, ROI.
      7. Include AI reasoning metadata in REASONING_START { ... } REASONING_END block.
      
      ${actionProtocolManifest}
    `;

    const contents = history.map(m => ({
      role: m.role === 'ai' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));
    
    contents.push({ role: 'user', parts: [{ text: `[VERSION_ACTIVE: v${dataset.version}] User Query: ${message}` }] });

    const responseStream = await ai.models.generateContentStream({
      model: MODEL_NAME,
      contents,
      config: { systemInstruction, temperature: 0.1 } 
    });

    let fullText = "";
    for await (const chunk of responseStream) {
      const text = chunk.text || "";
      fullText += text;
      if (onChunk) onChunk(text);
    }

    const actionMatch = fullText.match(/ACTION_START\s*(\{[\s\S]*?\})\s*ACTION_END/);
    const reasoningMatch = fullText.match(/REASONING_START\s*(\{[\s\S]*?\})\s*REASONING_END/);

    let action: CopilotAction | undefined;
    if (actionMatch) { try { action = JSON.parse(actionMatch[1]); } catch (e) {} }

    let reasoning: AIReasoning | undefined;
    if (reasoningMatch) { try { reasoning = JSON.parse(reasoningMatch[1]); } catch (e) {} }

    let cleanContent = fullText
      .replace(/ACTION_START[\s\S]*?ACTION_END/g, "")
      .replace(/REASONING_START[\s\S]*?REASONING_END/g, "")
      .trim();

    return { content: cleanContent || "State Synchronized.", action, reasoning };
  } catch (error: any) {
    return { content: "System link unstable. Data remains secure." };
  }
};

export const generateInsights = async (dataset: Dataset, user?: UserProfile, auditMode: boolean = false, language: Language = 'EN'): Promise<AIInsight[]> => {
  if (!process.env.API_KEY) return [];
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Return 4-6 decision-ready JSON insights for VERSION v${dataset.version} of "${dataset.name}". 
    
    STRICT REQUIREMENT: All insights must be derived from the current state of version ${dataset.version}.
    
    FOR EACH INSIGHT, YOU MUST INCLUDE:
    - title (Impact focused headline)
    - description (Clear business observation for v${dataset.version})
    - financialImpact (Value in $ or %)
    - recommendedAction (Specific strategic step)
    - riskOfInaction (Cost of doing nothing)
    - type ('leak' | 'opportunity' | 'risk' | 'pattern')
    - score (confidence 0-100)
    - trust (Object with 'status', 'confidence', 'completeness', 'factors' as array of strings)
    - audit (Object with 'sources', 'assumptions', 'limitations')
    
    Focus on revenue leaks, underperforming segments, and high-risk trends found in version ${dataset.version}.`;
    
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });
    return JSON.parse(response.text || '[]') as AIInsight[];
  } catch (error) { return []; }
};

export const generateExecutiveReport = async (dataset: Dataset, eda: EDAProfile, user?: UserProfile, language: Language = 'EN'): Promise<string> => {
  if (!process.env.API_KEY) return "Initializing...";
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Generate a decision-ready Board Brief for VERSION v${dataset.version} of "${dataset.name}".
    Strict focus on the CURRENT state of version ${dataset.version}:
    1. Top-line Impact (Current v${dataset.version} state)
    2. Revenue Leak Analysis (v${dataset.version})
    3. Action Plan (Priority 1, 2, 3)
    4. Compliance & Audit (Confidence levels/Assumptions for v${dataset.version})
    
    Use professional HTML. Executive tone.`;

    const response = await ai.models.generateContent({ model: MODEL_NAME, contents: prompt });
    return response.text || "Report generation failed.";
  } catch (e) { return "Neural link failed. Please retry."; }
};
