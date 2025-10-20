
import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

// Lazily initialize the AI client to avoid app crash if API key is missing
function getAiClient(): GoogleGenAI | null {
  const API_KEY = process.env.API_KEY;
  if (!API_KEY) {
    console.warn("API_KEY is not set. AI features will not work.");
    return null;
  }
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
  }
  return ai;
}

const model = 'gemini-2.5-flash';
const systemInstruction = `You are a friendly and knowledgeable assistant for FarmFresh Marketplace, an online store that sells fresh produce and artisanal goods directly from local farmers. 
Your goal is to help users with their questions about products, orders, cooking tips, and farming practices. 
Keep your answers concise, helpful, and positive. 
If a user asks a question unrelated to the marketplace, farming, food, or cooking, politely decline to answer.
Do not make up information about products not in our store. You can offer general advice.`;

export async function runChat(userMessage: string): Promise<string> {
  const client = getAiClient();
  if (!client) {
    return "The AI assistant is currently unavailable because the API key is not configured.";
  }
  
  try {
    const response = await client.models.generateContent({
      model,
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 1,
        topK: 32,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
}
