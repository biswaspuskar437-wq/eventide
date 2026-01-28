import { GoogleGenAI } from "@google/genai";

// Initialize the API client
// Note: In a real app, ensure import.meta.env.VITE_API_KEY is defined in your build environment.
// For this demo, we assume the environment variable is injected.
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY || '' });

export const generateEventAdvice = async (userPrompt: string): Promise<string> => {
  // Graceful Fallback for Demo without API Key
  if (!import.meta.env.VITE_API_KEY) {
    console.warn("VITE_API_KEY is missing. Returning mock AI response.");
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay

    const lowerPrompt = userPrompt.toLowerCase();
    if (lowerPrompt.includes("theme")) return "For a summer wedding, consider a 'Tropical Elegance' theme with vibrant orchids, palm leaves, and gold accents. It feels luxurious yet relaxed!";
    if (lowerPrompt.includes("venue")) return "Based on your location, I recommend checking out 'The Grand Ballroom' for luxury or 'Sunset Gardens' for an outdoor vibe. Both have availability next month.";
    if (lowerPrompt.includes("budget")) return "To save on budget, consider booking a venue on a Friday or Sunday, which can be 20-30% cheaper than Saturdays. Also, buffets are often more cost-effective than plated dinners.";
    return "That sounds like a great idea! I can help you organize the details. Would you like to see some vendor recommendations for that?";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: "You are Eventide AI, an expert event planner assistant. Help users with venue ideas, themes, scheduling, and vendor recommendations. Keep answers concise and helpful.",
      },
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the planning intelligence network right now.";
  }
};