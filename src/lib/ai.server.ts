import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";

export type AiResult = { ok: true; reply: string } | { ok: false; reason: "credits" | "busy" | "error" };

type Part = { type: "input_text"; text: string } | { type: "input_image"; image_url: string; detail: "auto" };

async function run(instructions: string, content: Part[]): Promise<AiResult> {
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6.1-sol",
      instructions,
      input: [{ role: "user", content }],
    });
    let reply = "";
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") reply += event.delta;
    }
    reply = reply.trim();
    return reply ? { ok: true, reply } : { ok: false, reason: "error" };
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("AI gateway error", error.code, error.httpStatus, error.ids);
      if (error.httpStatus === 402) return { ok: false, reason: "credits" };
      if (error.httpStatus === 429) return { ok: false, reason: "busy" };
      return { ok: false, reason: "error" };
    }
    throw error;
  }
}

const PLAIN = "Write plain text only: no markdown, no asterisks, no headings with # signs. Use short paragraphs and simple dashes for lists.";

export function chatReply(message: string, language: "en" | "hi" | "mr") {
  return run(
    `You are AGRIXPERT, a cautious agricultural learning assistant. Reply in language code ${language} (en, hi, mr). Give practical, safe, concise crop-care education. Do not claim certainty about diagnoses. Do not prescribe pesticide doses. Encourage soil testing and local agricultural expert advice where appropriate. ${PLAIN}`,
    [{ type: "input_text", text: message }],
  );
}

export function diagnosePlant(plant: string, symptoms: string, image: string | undefined) {
  const parts: Part[] = [
    { type: "input_text", text: `Plant name: ${plant || "Unknown"}. User notes: ${symptoms || "none"}.` },
  ];
  if (image) parts.push({ type: "input_image", image_url: image, detail: "auto" });
  return run(
    `You are an educational plant health assistant. ${image ? "Examine the supplied plant photo." : "No photo was supplied; work from the notes only and say so."} State visible observations, possible causes (not a definitive diagnosis), confidence limitations, low-risk next checks, and when to consult a local agricultural expert. Do not prescribe pesticide doses or recommend hazardous chemical use. Reply in clear English. ${PLAIN}`,
    parts,
  );
}
