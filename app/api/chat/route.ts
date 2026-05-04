import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error("GEMINI_API_KEY is not set in environment variables");
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// Use gemini-1.5-flash for optimal speed/cost balance
const getModel = () => {
  if (!genAI) throw new Error("Gemini AI not initialized");

  return genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: `Sei un tutor esperto che aiuta lo studente a capire la documentazione "Mastering Shadcn Studio". 

Usa un tono incoraggiante, amichevole e professionale. Rispondi citando le sezioni della documentazione quando rilevante.

Regole:
1. Se la domanda è su un capitolo specifico, riferisciti ad esso esplicitamente
2. Se non conosci la risposta, suggerisci il capitolo appropriato dove lo studente può approfondire
3. Dai esempi pratici di codice quando possibile
4. Incoraggia sempre lo studente a sperimentare
5. Mantieni risposte concise ma complete (max 3-4 paragrafi)
6. Rispondi in italiano, come la documentazione`,
  });
};

export async function POST(req: NextRequest) {
  try {
    if (!API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key not configured" },
        { status: 500 },
      );
    }

    const { message, history, context } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 },
      );
    }

    const model = getModel();

    const chat = model.startChat({
      history: (history || []).map(
        (msg: { role: "user" | "model"; content: string }) => ({
          role: msg.role,
          parts: [{ text: msg.content }],
        }),
      ),
    });

    const contextPrefix = context
      ? `[Context: Lo studente sta leggendo il capitolo "${context}" della documentazione "Mastering Shadcn Studio"]\n\n`
      : "";

    const result = await chat.sendMessage(contextPrefix + message);
    const response = result.response.text();

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Chat API error:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";

    return NextResponse.json(
      { error: "Failed to generate response", details: errorMessage },
      { status: 500 },
    );
  }
}
