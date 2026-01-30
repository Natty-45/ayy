import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize globally if key is present, otherwise handle gracefully in calls
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateProjectScope = async (
  clientName: string,
  projectType: string,
  description: string
): Promise<string> => {
  if (!ai) {
    return "AI Service Unavailable: Please configure API_KEY.";
  }

  try {
    const prompt = `
      You are a senior technical consultant for "Ayaan Digital Marketing & Software".
      A potential client named ${clientName} wants a "${projectType}" project.
      Description: "${description}"

      Please generate a brief, professional, and exciting project scope proposal (max 150 words).
      Focus on how our company can solve their problem using modern technology or marketing strategies.
      Keep the tone professional yet inviting.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster response on simple task
      }
    });

    return response.text || "Could not generate proposal.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "We encountered an error generating your AI proposal. Please contact us directly.";
  }
};
