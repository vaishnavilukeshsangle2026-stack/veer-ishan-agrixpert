import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Mic, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useApp } from "@/components/agrixpert/app-context";
import { PageTitle } from "@/components/agrixpert/parts";
import { demoChatAnswer } from "@/lib/agrixpert-data";
import { supabase } from "@/integrations/supabase/client";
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
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecognitionCtor = new () => Recognition;

/** What to tell the farmer for each way the browser's speech recognition can fail. */
export function voiceErrorMessage(code: string): string | null {
  switch (code) {
    case "aborted":
      return null;
    case "not-allowed":
    case "service-not-allowed":
      return "Microphone is blocked. Allow the microphone for this site, or open the app in its own browser tab.";
    case "no-speech":
      return "No speech was heard. Tap the microphone and try again.";
    case "audio-capture":
      return "No microphone was found on this device.";
    case "network":
      return "Voice input needs an internet connection. Please try again.";
    case "language-not-supported":
      return "Voice input is not available for this language in this browser.";
    default:
      return "Voice input stopped. Please try again.";
  }
}

async function fetchQuestions() {
  const { data, error } = await supabase
    .from("questions")
    .select("id, question, answer, created_at")
    .order("created_at", { ascending: false })
    .order("id")
    .limit(50);
  if (error) throw error;
  return data;
}

function AssistantPage() {
  const { lang, toast, user } = useApp();
  const queryClient = useQueryClient();
  const userId = user?.id ?? null;
  const history = useQuery({ queryKey: ["questions", userId], queryFn: fetchQuestions, enabled: userId !== null });
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<Recognition | null>(null);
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

  useEffect(() => () => recognitionRef.current?.abort(), []);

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
    if (userId) {
      const { error } = await supabase.from("questions").insert({ question: message, answer, language: lang });
      if (error) toast("This question could not be saved to your account.");
      else void queryClient.invalidateQueries({ queryKey: ["questions", userId] });
    }
  }

  function onVoice() {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) {
      toast("Voice input is not supported in this browser. Try Chrome.");
      return;
    }
    const recognition = new SR();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) transcript += event.results[i]?.[0]?.transcript ?? "";
      if (transcript) setInput(transcript.slice(0, 2000));
    };
    recognition.onerror = (event) => {
      const message = voiceErrorMessage(event.error);
      if (message) toast(message);
    };
    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };
    try {
      recognition.start();
      recognitionRef.current = recognition;
      setListening(true);
    } catch {
      toast("Voice input could not start. Please try again.");
    }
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
            placeholder={listening ? "Listening… speak now" : "Ask about your crop, soil or plant..."}
            maxLength={2000}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="button"
            className={`btn ghost icon-only${listening ? " listening" : ""}`}
            title={listening ? "Stop listening" : "Speak"}
            aria-label={listening ? "Stop listening" : "Speak"}
            aria-pressed={listening}
            onClick={onVoice}
          >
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
      <div className="panel history-panel">
        <div className="section-head">
          <h2>Your saved questions{user && history.data ? ` (${history.data.length})` : ""}</h2>
        </div>
        {!user ? (
          <p className="sync-note" data-testid="questions-note">
            <Link to="/auth">Sign in</Link> to save your questions and answers and see them on all your devices.
          </p>
        ) : history.isError ? (
          <div className="empty">Your saved questions could not be loaded. Please reload the page.</div>
        ) : history.data?.length ? (
          <div className="history-list">
            {history.data.map((q) => (
              <details key={q.id}>
                <summary>
                  <span>{q.question}</span>
                  <small>{new Date(q.created_at).toLocaleDateString()}</small>
                </summary>
                <p>{q.answer}</p>
              </details>
            ))}
          </div>
        ) : (
          <div className="empty">{history.isPending ? "Loading…" : "Questions you ask will be saved here."}</div>
        )}
      </div>
    </>
  );
}
