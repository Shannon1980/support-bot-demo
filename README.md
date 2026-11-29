# AI Support Bot Demo (Summit Comfort HVAC)

Portfolio demo of a small business support chatbot that:
- answers pricing, hours, and policy questions **only** from the business's knowledge base
- checks service area by ZIP (tool call)
- captures leads with urgency triage (tool call) into Supabase or memory
- handles safety-critical cases (gas smell) with a fixed script
- shows every captured lead in an owner dashboard at `/leads`

Stack: Next.js 16 App Router, AI SDK 7, Claude, Tailwind 4, Supabase (optional).

## Run it

```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY
npm run dev
```

Leads store in memory until you set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. Run `supabase/schema.sql` in the Supabase SQL editor first.

## Deploy to Railway

```bash
railway init
railway variables --set ANTHROPIC_API_KEY=sk-... --set SUPABASE_URL=... --set SUPABASE_SERVICE_ROLE_KEY=...
railway up
railway domain
```

Use Supabase storage on Railway, since memory resets on every deploy.

## Reskin for a client in 10 minutes

Everything business-specific lives in `lib/knowledge.ts`: name, phone, service ZIPs, and the knowledge base markdown. Swap that file and the bot is theirs.
