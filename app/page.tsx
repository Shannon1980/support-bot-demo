import Link from "next/link";
import { ChatWidget } from "@/components/chat-widget";
import { business } from "@/lib/knowledge";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-lg font-bold tracking-tight">{business.name}</span>
        <div className="flex items-center gap-6 text-sm text-slate-600">
          <span>{business.phone}</span>
          <Link href="/leads" className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-900 hover:bg-slate-100">
            Owner dashboard →
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">Demo site</p>
        <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight">Stay comfortable all year. We answer 24/7.</h1>
        <p className="mt-5 max-w-xl text-lg text-slate-600">{business.tagline}. Ask the assistant anything, from pricing to emergencies, and it books the callback for you.</p>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            ["Answers instantly", "Pricing, hours, and policies from your own knowledge base, never made up."],
            ["Captures every lead", "Collects name, phone, and issue, then drops it straight into your dashboard."],
            ["Knows an emergency", "Flags no heat and gas smells, gives safety steps, and prioritizes callback."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <ChatWidget businessName={business.name} />
    </main>
  );
}
