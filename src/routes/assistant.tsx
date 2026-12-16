import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Mic, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useApp } from "@/components/agrixpert/app-context";
import { PageTitle } from "@/components/agrixpert/parts";
import { demoChatAnswer } from "@/lib/agrixpert-data";
import { askAssistant } from "@/lib/ai.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/assistant")({
  head: () =>
    pageHead(
      "AI Farming Assistant | AGRIXPERT",
      "Ask questions about plant care, crop planning, soil, pests or sustainable farming in English, Hindi or Marathi.",
    ),
  component: AssistantPage,
});

type Bubble = { id: number; text: string; user: boolean };

type Recognition = {
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  start: () => void;
};
type RecognitionCtor = new () => Recognition;

function AssistantPage() {
  const { lang, toast } = useApp();
  const ask = useServerFn(askAssistant);
  const mutation = useMutation({ mutationFn: ask });
  const [input, setInput] = useState("");
  const [bubbles, setBubbles] = useState<Bubble[]>([
    {
      id: 0,
      text: "🌱 Namaste! I am your AGRIXPERT farming assistant. Ask me a farming question in English, Hindi or Marathi.",
      user: false,
    },
  ]);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [bubbles, mutation.isPending]);

  function add(text: string, user: boolean) {
    setBubbles((prev) => [...prev, { id: nextId.current++, text, user }]);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const message = input.trim();
    if (!message || mutation.isPending) return;
    add(message, true);
    setInput("");
    let answer = demoChatAnswer;
    try {
      const res = await mutation.mutateAsync({ data: { message: message.slice(0, 2000), language: lang } });
      if (res.ok) answer = res.reply;
      else if (res.reason === "busy") toast("The assistant is busy. Showing general guidance.");
    } catch {
      // Network problem: fall back to the general guidance.
    }
    add(answer, false);
  }

  function onVoice() {
    const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) {
      toast("Voice input is not supported in this browser.");
      return;
    }
    const recognition = new SR();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) setInput(transcript);
    };
    recognition.start();
  }

  return (
    <>
      <PageTitle
        title="AI Farming Assistant"
        desc="Ask questions about plant care, crop planning, soil, pests or sustainable farming."
      />
      <div className="chat-box">
        <div className="chat-messages" ref={listRef} aria-live="polite">
          {bubbles.map((b) => (
            <div key={b.id} className={`bubble${b.user ? " user" : ""}`} style={{ whiteSpace: "pre-wrap" }}>
              {b.text}
            </div>
          ))}
          {mutation.isPending && <div className="bubble">🌱 Thinking…</div>}
        </div>
        <form className="chat-input" onSubmit={onSubmit}>
          <input
            aria-label="Your question"
            placeholder="Ask about your crop, soil or plant..."
            maxLength={2000}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="button" className="btn ghost icon-only" title="Speak" aria-label="Speak" onClick={onVoice}>
            <Mic size={18} strokeWidth={1.8} aria-hidden />
          </button>
          <button className="btn with-icon" disabled={mutation.isPending}>
            Send
            <Send size={15} strokeWidth={2} aria-hidden />
          </button>
        </form>
      </div>
      <p className="muted chat-note">
        AI answers are educational guidance. Confirm disease or pest treatment with a local agricultural expert.
      </p>
    </>
  );
}
