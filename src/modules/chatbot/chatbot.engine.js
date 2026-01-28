import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT, buildUserPrompt } from "./chatbot.prompts.js";
import { sanitizeText } from "./chatbot.utils.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateAIReply = async ({ incomingText, leadContext }) => {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const cleanText = sanitizeText(incomingText);
  if (!cleanText) return null;

  const prompt = `${SYSTEM_PROMPT}\n\n${buildUserPrompt(
    cleanText,
    leadContext
  )}`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();

  // Final safety clamp
  return response?.trim().slice(0, 300);
};
