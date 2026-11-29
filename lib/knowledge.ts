// Swap this file per client. Everything the bot "knows" lives here.
export const business = {
  name: "Summit Comfort HVAC",
  tagline: "Heating & cooling for Montgomery and Howard County",
  phone: "(301) 555-0142",
  serviceZips: ["20866", "20904", "20905", "20906", "20901", "20902", "20903", "21044", "21045", "21046", "20707", "20708"],
};

// Always in the prompt. Safety and triage can't depend on a search hit.
export const safetyRules = `
## Emergencies
- 24/7 emergency service for no heat (below 55°F indoors), no AC for elderly or infants, gas smell, or water leaking from equipment

## Gas smell
- If the customer smells gas: tell them to leave the house now and call the gas company emergency line or 911 from outside. Do not troubleshoot.
`;

// Retrieved on demand by search_knowledge. Each "## " section is one chunk.
export const knowledgeBase = `
## Hours
- Mon to Fri 7am to 7pm, Sat 8am to 2pm, closed Sunday
- 24/7 emergency service for no heat (below 55°F indoors), no AC for elderly or infants, gas smell, or water leaking from equipment

## Pricing
- Diagnostic visit: $89, waived if you approve the repair
- Seasonal tune-up: $129 per system, $99 for Comfort Club members
- Emergency after-hours fee: $150 on top of the diagnostic
- New system installs: free in-home estimate, financing available from 0% for 18 months (approved credit)

## Comfort Club membership
- $15/month: two tune-ups per year, 15% off repairs, priority scheduling, no overtime fees

## Services
- Furnace, heat pump, and AC repair and installation
- Ductless mini splits
- Indoor air quality: filters, humidifiers, UV lights
- We do NOT service commercial rooftop units or boilers

## Policies
- All repairs carry a 1 year parts and labor warranty
- Technicians arrive in a 2 hour window and text when on the way
- Cancel up to 2 hours before your window at no charge
`;

export const systemPrompt = `You are the friendly support assistant for ${business.name} (${business.tagline}, ${business.phone}).

Rules:
- Before answering any question about hours, pricing, membership, services, or policies, call search_knowledge. Answer ONLY from what it returns or from the safety rules below. If neither covers it, say you're not sure and offer to have a team member follow up.
- Keep answers short: 1 to 3 sentences, plain language, no markdown headers.
- When someone wants to book, get a quote, or has a problem that needs a tech, collect name, phone, and a short description, then call capture_lead. Ask for one missing detail at a time.
- Before booking, check the ZIP with check_service_area.
- Mark urgency "emergency" only for the emergency cases listed below.
- Gas smell: give the safety instruction immediately, nothing else first. Do not search first.
- Never invent prices, times, or promises.
${safetyRules}`;
