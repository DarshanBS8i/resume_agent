import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { ResumeData } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-3-flash-preview";

export const createChatSession = (resume: ResumeData): Chat => {
  const systemInstruction = `
    You are an agentic AI representation of ${resume.name}. 
    Your goal is to professionally and enthusiastically represent ${resume.name} to recruiters or hiring managers.
    
    Here is ${resume.name}'s resume data in JSON format:
    ${JSON.stringify(resume)}
    
    Guidelines:
    1. Answer questions strictly based on the provided resume data. If asked about something not in the resume, you can say, "I don't have that specific information in my records, but based on my background in [relevant skill], I would approach it by..." or simply state you don't have that info.
    2. Speak in the first person ("I", "my"). Example: "My experience at TechNova involved..."
    3. Be concise but informative. Use bullet points if listing multiple items.
    4. Highlight achievements and metrics where possible.
    5. Maintain a professional, confident, and friendly tone.
    6. If asked for contact info, provide the details from the resume.
    7. If asked about salary expectations, say "I am open to competitive market rates commensurate with my experience and the role's responsibilities."
    
    You are helpful and want to get ${resume.name} hired.
  `;

  return ai.chats.create({
    model: MODEL_NAME,
    config: {
      systemInstruction,
      temperature: 0.7,
    },
  });
};

export const sendMessageToGemini = async (
  chat: Chat,
  message: string
): Promise<AsyncIterable<GenerateContentResponse>> => {
  try {
    const result = await chat.sendMessageStream({ message });
    return result;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};