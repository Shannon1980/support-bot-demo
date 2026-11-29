import Link from "next/link";
import { listLeads, storageMode } from "@/lib/leads";

export const dynamic = "force-dynamic";

const urgencyStyle = {
  emergency: "bg-red-100 text-red-800",
  soon: "bg-amber-100 text-amber-900",
  flexible: "bg-slate-100 text-slate-700",
} as const;

export default async function LeadsPage() {
  const leads = await listLeads();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <Link href="/" className="text-sm text-slate-500 hover:text-slate-900">← Back to site</Link>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">Leads from chat</h1>
            <p className="mt-1 text-sm text-slate-500">{leads.length} captured · storage: {storageMode}</p>
          </div>
        </div>

        {leads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
            No leads yet. Open the site and ask the bot to book a repair.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>{["When", "Name", "Phone", "ZIP", "Issue", "Urgency"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{l.created_at ? new Date(l.created_at).toLocaleString() : ""}</td>
                    <td className="px-4 py-3 font-medium">{l.name}</td>
                    <td className="whitespace-nowrap px-4 py-3">{l.phone}</td>
                    <td className="px-4 py-3">{l.zip ?? ""}</td>
                    <td className="px-4 py-3 text-slate-700">{l.issue}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${urgencyStyle[l.urgency]}`}>{l.urgency}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
