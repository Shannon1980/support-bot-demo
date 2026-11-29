import { createClient } from "@supabase/supabase-js";

export type Lead = {
  id?: string;
  name: string;
  phone: string;
  email?: string | null;
  zip?: string | null;
  issue: string;
  urgency: "emergency" | "soon" | "flexible";
  created_at?: string;
};

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

// In-memory fallback so the demo runs with zero setup
const g = globalThis as unknown as { __leads?: Lead[] };
const memory = (g.__leads ??= []);

export async function saveLead(lead: Lead): Promise<Lead> {
  if (!supabase) {
    const saved = { ...lead, id: crypto.randomUUID(), created_at: new Date().toISOString() };
    memory.unshift(saved);
    return saved;
  }
  const { data, error } = await supabase.from("leads").insert(lead).select().single();
  if (error) throw error;
  return data;
}

export async function listLeads(): Promise<Lead[]> {
  if (!supabase) return memory;
  const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(100);
  if (error) throw error;
  return data ?? [];
}

export const storageMode = supabase ? "supabase" : "memory";
