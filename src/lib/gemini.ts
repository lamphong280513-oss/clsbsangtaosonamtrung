import { GoogleGenAI } from "@google/genai";

const MODELS = [
  'gemini-3-flash-preview',
  'gemini-3-pro-preview',
  'gemini-2.5-flash'
];

export const callGeminiAI = async (prompt: string, apiKey: string, modelIndex = 0): Promise<string | null> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const modelName = MODELS[modelIndex] || MODELS[0];
  
  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        temperature: 0.7,
        maxOutputTokens: 4096,
      }
    });

    if (!response.text) {
      throw new Error(`Empty response from model ${modelName}`);
    }

    return response.text;
  } catch (error: any) {
    console.error(`Error calling Gemini API with model ${modelName}:`, error);
    
    // Fallback logic
    if (modelIndex < MODELS.length - 1) {
      console.log(`Falling back from ${modelName} to next model...`);
      return callGeminiAI(prompt, apiKey, modelIndex + 1);
    }
    
    // If all models fail, propagate the raw error
    throw error;
  }
};
