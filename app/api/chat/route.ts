import { anthropic } from "@ai-sdk/anthropic";
import { convertToModelMessages, isStepCount, streamText, tool, type UIMessage } from "ai";
import { z } from "zod";
import { business, systemPrompt } from "@/lib/knowledge";
import { saveLead } from "@/lib/leads";
import { searchKnowledge } from "@/lib/rag";

export const maxDuration = 30;

const tools = {
  search_knowledge: tool({
    description: "Search the business knowledge base for hours, pricing, membership, services, and policies.",
    inputSchema: z.object({ query: z.string().describe("What the customer is asking about") }),
    execute: async ({ query }) => {
      const results = await searchKnowledge(query);
      return results.length ? { results } : { results, note: "Nothing in the knowledge base matches." };
    },
  }),
  check_service_area: tool({
    description: "Check whether a ZIP code is in the service area.",
    inputSchema: z.object({ zip: z.string().describe("5 digit US ZIP") }),
    execute: async ({ zip }) => ({ zip, inArea: business.serviceZips.includes(zip.trim()) }),
  }),
  capture_lead: tool({
    description: "Save a service request so the dispatch team can call the customer back.",
    inputSchema: z.object({
      name: z.string(),
      phone: z.string(),
      email: z.string().optional(),
      zip: z.string().optional(),
      issue: z.string().describe("One sentence summary of the problem or request"),
      urgency: z.enum(["emergency", "soon", "flexible"]),
    }),
    execute: async (input) => {
      const lead = await saveLead(input);
      return { ok: true, id: lead.id, callbackWindow: input.urgency === "emergency" ? "15 minutes" : "1 business hour" };
    },
  }),
};

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: anthropic(process.env.CHAT_MODEL ?? "claude-haiku-5-5"),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    tools,
    stopWhen: isStepCount(6),
  });

  return result.toUIMessageStreamResponse();
}
