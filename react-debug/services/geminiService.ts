import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeCodeWithGemini = async (codeSnippet: string, userQuery: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure your environment.";
  }

  try {
    const modelId = 'gemini-2.5-flash';
    const systemInstruction = `You are a world-class Senior React Engineer and Debugging Expert. 
    Your goal is to help the user identify bugs, infinite loops, performance issues, or bad patterns in their React code.
    Explain the issue clearly and provide the corrected code block.
    Be concise but thorough. Focus on React best practices (Hooks rules, immutability, etc.).`;

    const prompt = `
    User Query: ${userQuery}
    
    Code Snippet to Analyze:
    \`\`\`tsx
    ${codeSnippet}
    \`\`\`
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text || "No response generated from the model.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Error analyzing code: ${(error as Error).message}`;
  }
};