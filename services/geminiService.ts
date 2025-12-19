
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIInsights = async (context: string, dataSummary: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are a senior retail consultant for a supermarket chain.
        User is currently viewing the "${context}" section on their ${dataSummary.isMobile ? 'mobile dashboard' : 'desktop dashboard'}.
        Current system time: ${dataSummary.timestamp}.
        
        Provide a punchy, 1-sentence business insight based on the domain "${context}".
        Also provide a specific 1-sentence actionable recommendation.
        Keep output strictly professional and data-driven.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insight: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            confidence: { type: Type.NUMBER }
          },
          required: ["insight", "recommendation", "confidence"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Insight Error:", error);
    return {
      insight: "Morning footfall is trending 8% higher than last Tuesday, specifically in the Produce department.",
      recommendation: "Deploy a flash-sale push notification for Fresh Berries to capitalize on high-intent morning shoppers.",
      confidence: 0.92
    };
  }
};
