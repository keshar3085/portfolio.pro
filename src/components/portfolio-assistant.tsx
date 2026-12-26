"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  "Tell me about Keshar's projects",
  "What are her technical skills?",
  "Tell me about her experience",
];

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm Keshar's AI portfolio assistant. Ask me about her projects, skills, experience, or education." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  async function sendMessage(event?: FormEvent, suggested?: string) {
    event?.preventDefault();
    const text = (suggested ?? input).trim();
    if (!text || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to get a response.");
      setMessages((current) => [...current, { role: "assistant", content: data.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3">
      {open && (
        <section className="flex h-[min(620px,calc(100dvh-110px))] w-[min(390px,calc(100vw-28px))] flex-col overflow-hidden rounded-2xl border border-[#30363d] bg-[#0d1117] shadow-2xl shadow-black/50" aria-label="Keshar AI assistant">
          <header className="flex items-center justify-between border-b border-[#30363d] bg-[#161b22] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#30363d] bg-[#0d1117] text-[#58a6ff]"><Sparkles className="h-5 w-5" /></div>
              <div>
                <p className="text-sm font-semibold text-[#e6edf3]">Keshar AI</p>
                <p className="flex items-center gap-1.5 text-[11px] text-[#8b949e]"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Portfolio assistant</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="rounded-lg p-2 text-[#8b949e] transition hover:bg-[#21262d] hover:text-white"><X className="h-4 w-4" /></button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-3 text-sm leading-6 ${message.role === "user" ? "rounded-br-md bg-[#1f6feb] text-white" : "rounded-bl-md border border-[#30363d] bg-[#161b22] text-[#c9d1d9]"}`}>
                  {message.role === "assistant" && <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#58a6ff]"><Bot className="h-3 w-3" /> Keshar AI</div>}
                  {message.content}
                </div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] text-[#8b949e]">TRY ASKING</p>
                {suggestions.map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => sendMessage(undefined, suggestion)} className="block w-full rounded-xl border border-[#30363d] bg-[#161b22] px-3 py-2 text-left text-xs text-[#c9d1d9] transition hover:border-[#58a6ff]/60 hover:text-white">{suggestion}</button>
                ))}
              </div>
            )}
            {loading && <div className="flex items-center gap-2 text-xs text-[#8b949e]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#58a6ff]" /> Thinking...</div>}
            <div />
          </div>

          {error && <p role="alert" className="px-4 pb-2 text-xs text-rose-400">{error}</p>}
          <form onSubmit={sendMessage} className="flex items-end gap-2 border-t border-[#30363d] bg-[#161b22] p-3">
            <textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void sendMessage(); } }} rows={1} maxLength={2000} placeholder="Ask about Keshar..." className="max-h-24 min-h-10 flex-1 resize-none rounded-xl border border-[#30363d] bg-[#0d1117] px-3 py-2.5 text-sm text-[#e6edf3] outline-none placeholder:text-[#6e7681] focus:border-[#58a6ff]" />
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#238636] text-white transition hover:bg-[#2ea043] disabled:cursor-not-allowed disabled:opacity-40"><Send className="h-4 w-4" /></button>
          </form>
          <p className="border-t border-[#30363d] px-3 py-1.5 text-center text-[10px] text-[#6e7681]">Powered by OpenAI · Answers based on portfolio information</p>
        </section>
      )}

      <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close Keshar AI" : "Open Keshar AI"} className="flex h-14 w-14 items-center justify-center rounded-full border border-[#30363d] bg-[#238636] text-white shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:bg-[#2ea043] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58a6ff]">
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
