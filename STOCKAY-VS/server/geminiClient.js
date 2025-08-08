import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function runGeminiPrompt(prompt) {
  try {
    // Get the generative model instance
    const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-pro" });
    
    // Generate content based on the prompt
    const result = await model.generateContent(prompt);
    
    // Return the generated text response
    return result.response.text();
  } catch (err) {
    console.error("Gemini API Error:", err);
    throw err;
  }
}
