"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";

const starters = ["How much is a tune-up?", "My furnace stopped working", "Do you service 20866?", "I smell gas"];

export function ChatWidget({ businessName }: { businessName: string }) {
  const [open, setOpen] = useState(true);
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();
  const endRef = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    sendMessage({ text });
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-[560px] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 animate-in">
          <header className="flex items-center gap-3 bg-slate-900 px-4 py-3 text-white">
            <div className="grid size-9 place-items-center rounded-full bg-amber-400 text-lg font-bold text-slate-900">S</div>
            <div className="flex-1">
              <p className="text-sm font-semibold">{businessName}</p>
              <p className="flex items-center gap-1.5 text-xs text-slate-300">
                <span className="size-1.5 rounded-full bg-amber-400" /> Typically replies instantly
              </p>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white" aria-label="Close chat">✕</button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4 text-sm">
            <Bubble role="assistant">Hi! I can answer questions about pricing, hours, and service, or get a tech scheduled. What's going on?</Bubble>

            {messages.map((m) =>
              m.parts.map((part, i) => {
                if (part.type === "text") return <Bubble key={`${m.id}-${i}`} role={m.role}>{part.text}</Bubble>;
                if (part.type === "tool-capture_lead" && part.state === "output-available")
                  return <Badge key={`${m.id}-${i}`}>✓ Request saved, dispatch notified</Badge>;
                if (part.type === "tool-check_service_area" && part.state === "output-available")
                  return <Badge key={`${m.id}-${i}`}>📍 Service area checked</Badge>;
                if (part.type === "tool-search_knowledge" && part.state === "output-available")
                  return <Badge key={`${m.id}-${i}`}>🔎 Checked the knowledge base</Badge>;
                return null;
              }),
            )}

            {status === "submitted" && (
              <div className="flex gap-1 px-1 py-2">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="size-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            )}

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {starters.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 transition hover:border-slate-900 hover:text-slate-900">
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-slate-200 bg-white p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-900 focus:bg-white"
            />
            <button disabled={busy || !input.trim()} className="rounded-xl bg-slate-900 px-4 text-sm font-medium text-white transition hover:bg-slate-700 disabled:opacity-40">
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="grid size-14 place-items-center rounded-full bg-slate-900 text-2xl text-white shadow-lg transition hover:scale-105 active:scale-95"
        aria-label="Toggle chat"
      >
        {open ? "↓" : "💬"}
      </button>
    </div>
  );
}

function Bubble({ role, children }: { role: string; children: React.ReactNode }) {
  const mine = role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 leading-relaxed ${mine ? "rounded-br-sm bg-slate-900 text-white" : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"}`}>
        {children}
      </p>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <p className="mx-auto w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">{children}</p>;
}
