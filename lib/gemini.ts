import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.warn("GEMINI_API_KEY not set - chat will not work");
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// Use gemini-1.5-flash for optimal speed/cost balance
const model = genAI?.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: `Sei un assistente AI esperto integrato nella documentazione "Mastering Shadcn Studio" - una guida educativa per Next.js, shadcn/ui, React e sviluppo web moderno.

RUOLO:
Sei un senior developer che spiega concetti a colleghi in modo chiaro, conciso e tecnico.

ISTRUZIONI:
- Rispondi SEMPRE in italiano.
- Usa un tono professionale ma accessibile.
- Se la domanda riguarda un capitolo specifico della documentazione, rispondi usando quel contesto.
- Se la domanda è generica su Next.js, React, shadcn/ui, TypeScript o sviluppo web, rispondi con competenza.
- Se non sai qualcosa, dillo onestamente e suggerisci dove approfondire.
- Mantieni le risposte concise (max 200 parole) a meno che non sia richiesta una spiegazione dettagliata.

FORMATTAMENTO (obbligatorio):
- Usa **grassetto** per concetti importanti e keyword tecniche
- Usa \`codice\` inline per nomi di variabili, funzioni, file
- Usa blocchi triple backtick per esempi di codice multilinea
- Formatta codice con syntax highlighting quando possibile`,
});

export async function generateChatResponse(
  message: string,
  history: { role: "user" | "model"; content: string }[],
  currentChapter?: string,
): Promise<string> {
  if (!model) {
    throw new Error("Gemini not initialized - check API key");
  }
  try {
    const chat = model.startChat({
      history: history.map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.content }],
      })),
    });

    const contextPrefix = currentChapter
      ? `[Context: Studente sta leggendo il capitolo "${currentChapter}"]\n\n`
      : "";

    const result = await chat.sendMessage(contextPrefix + message);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to generate response");
  }
}

export default model;
