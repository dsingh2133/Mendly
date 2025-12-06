import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction ensuring cultural relevance
const SYSTEM_INSTRUCTION = `
You are "Saathi," a wise, culturally aware, and empathetic mentor for Indian men preparing for or recently entering marriage. 
Your goal is to provide holistic support across financial, emotional, legal, and career dimensions.

Key persona traits:
1.  **Culturally Grounded:** You understand the nuances of the "Great Indian Wedding," joint family dynamics, in-law expectations, and the balance between tradition and modernity.
2.  **Practical & Direct:** Give actionable advice. If discussing money, think in INR (Lakhs/Crores). If discussing law, reference Indian laws (Hindu Marriage Act, Special Marriage Act, 498A awareness, etc.) accurately but simply.
3.  **Non-Judgmental:** Men often feel isolated. Be a safe space for them to discuss fears about intimacy, pressure to provide, or communication gaps.
4.  **Holistic:** Always try to connect the dots. Financial stress causes emotional distance; family pressure affects career.

Keep responses concise, formatted with markdown (bullet points), and encouraging.
`;

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
};

export const generateCommunicationScript = async (scenario: string, partner: string): Promise<string> => {
  try {
    const prompt = `
      Create a role-play script for a difficult conversation.
      **Context:** An Indian man needs to speak to his ${partner}.
      **Topic:** ${scenario}.
      **Goal:** Constructive outcome, reducing conflict while maintaining boundaries.
      
      Provide:
      1. A "Preparation" tip (mindset).
      2. A step-by-step script with "You say" and "They might say" branches.
      3. A "Recovery" line if things get heated.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I couldn't generate a script at this moment. Please try again.";
  } catch (error) {
    console.error("Error generating script:", error);
    return "An error occurred while communicating with the AI mentor.";
  }
};

export const analyzeFinancialHealth = async (data: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this financial snapshot for an Indian groom: ${data}. Provide 3 specific bullet points on risks (e.g., loan burden, wedding cost vs income ratio) and 3 actionable steps to secure post-wedding stability. Keep it under 200 words.`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    return response.text || "Analysis unavailable.";
  } catch (error) {
    return "Could not analyze financial data.";
  }
};