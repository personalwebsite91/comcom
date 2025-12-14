import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateChatReply = async (userMessage: string, context: string): Promise<string> => {
  try {
    if (!apiKey) return "I'm a simulated bot (Gemini API key missing).";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful Indian community member in a group about "${context}". 
      Reply to this message briefly (under 50 words) and casually using Indian English idioms if appropriate: "${userMessage}"`,
    });
    
    return response.text || "Interesting point! Tell me more.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "That's interesting! (AI currently offline)";
  }
};

export const generateIncubatorIdea = async (): Promise<string> => {
  try {
    if (!apiKey) return "A platform for connecting local artisans with global markets.";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a unique, innovative startup idea relevant to the Indian market (Tier 1 or Tier 2 cities). Keep it short, one sentence.",
    });
    return response.text || "A chai delivery subscription service for remote workers.";
  } catch (error) {
    return "A hyper-local delivery service for homemade food.";
  }
};

export const expandIncubatorIdea = async (idea: string): Promise<string> => {
  try {
    if (!apiKey) return "Business Model: Subscription.\nMVP: WhatsApp Bot.";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `For the startup idea: "${idea}", provide a brief Business Model and a 3-step MVP plan. Format as plain text with bullet points.`,
    });
    return response.text || "Analysis unavailable.";
  } catch (error) {
    return "Could not expand idea at this time.";
  }
};

export const generateAnnouncement = async (communityName: string): Promise<{title: string, content: string}> => {
   try {
    if (!apiKey) return { title: "Welcome!", content: "Thanks for joining us."};

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a short community announcement title and body for "${communityName}". Return valid JSON with keys "title" and "content".`,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const text = response.text;
    if(text) {
        return JSON.parse(text);
    }
    return { title: "Community Update", content: "Stay tuned for upcoming events!" };

  } catch (error) {
    return { title: "Community Update", content: "Check back later for more news." };
  }
}
