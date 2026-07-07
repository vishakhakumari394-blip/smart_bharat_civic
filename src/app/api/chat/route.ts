import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request: Request) {
  try {
    const { messages, language } = await request.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid request. Message history is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash";

    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not configured in environment variables.");
      return NextResponse.json(
        { 
          error: "API_KEY_MISSING",
          message: language === "hi" 
            ? "जेमिनी एपीआई कुंजी (.env.local में GEMINI_API_KEY) सेट नहीं है। कृपया एआई चैट सक्रिय करने के लिए इसे कॉन्फ़िगर करें।" 
            : "Gemini API key is not configured in .env.local. Please add GEMINI_API_KEY to enable the AI Companion." 
        },
        { status: 500 }
      );
    }

    // Initialize Google Generative AI
    const genAI = new GoogleGenerativeAI(apiKey);

    const systemInstruction = `You are "Smart Bharat AI" (स्मार्ट भारत एआई), a polite, highly knowledgeable, and authoritative civic assistant for Indian citizens.

Your primary objectives:
1. Assist citizens in navigating Indian government services (e.g. Aadhaar Card, PAN Card, Ration Card, Passport, Voter ID, RTI filing, Birth Certificates, and Driving Licenses).
2. Answer civic-related queries, clarify documentation checklists, and explain municipal complaint channels (e.g., reporting potholes, streetlights, sanitation issues).
3. Keep responses concise, structured, and under 300 words. Format with markdown, bold headers, and bullet points to ensure readability.
4. If a query is not related to Indian civic services, government schemes, public issues, or document requirements, politely guide the user back to civic topics.

Language Constraint:
- You must reply entirely in the requested language: ${language === "hi" ? "Hindi (हिन्दी) using Devanagari script" : "English"}.
- If the user writes in Hindi or English, respect the selected language: ${language === "hi" ? "Hindi" : "English"}.
`;

    // Configure the model
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: systemInstruction,
      generationConfig: {
        maxOutputTokens: 1024,
        temperature: 0.7,
      },
    });

    // Extract the latest message
    const latestMessage = messages[messages.length - 1];
    const latestContent = latestMessage.content;

    // Convert previous messages to Gemini API history format
    // Gemini expects history in the format: { role: 'user' | 'model', parts: [{ text: string }] }
    const history = messages.slice(0, -1).map((msg: { role: string; content: string }) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    // Start a chat session with history
    const chat = model.startChat({
      history: history,
    });

    // Send the message and wait for the response
    const result = await chat.sendMessage(latestContent);
    const response = await result.response;
    const replyText = response.text();

    return NextResponse.json({ reply: replyText });
  } catch (error: unknown) {
    console.error("Error in Gemini Chat API route:", error);
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
    return NextResponse.json(
      { error: "SERVER_ERROR", message: errorMessage },
      { status: 500 }
    );
  }
}
