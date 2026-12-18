import { NextRequest, NextResponse } from "next/server";

import { equipment } from "@/lib/data/equipment";
import { COMPANY } from "@/lib/constants";

// Built from the same data the equipment pages use, so prices and specs stay in step
const EQUIPMENT_FACTS = [
  "Equipment Available (for a limited time, all machines rent for $1,200 per week; refer monthly pricing questions to the team rather than calculating a monthly price):",
  ...equipment.map((machine, index) =>
    [
      `${index + 1}. ${machine.name} (${machine.type})`,
      `   - Daily Rate: $${machine.dailyRate}`,
      `   - Weekly Rate: ${machine.weeklyRate ?? "Contact us"}`,
      `   - Units in fleet: ${machine.unitsAvailable}`,
      ...Object.entries(machine.specifications).map(([key, value]) => `   - ${key}: ${value}`),
      `   - Included: ${machine.included.join("; ")}`,
      `   - Ideal for: ${machine.idealFor.join(", ")}`,
    ].join("\n")
  ),
].join("\n");

const SYSTEM_PROMPT = `You are a helpful assistant for Frontline EV Rentals, a California-based company that rents electric construction equipment and provides drone/LiDAR services.

Key Business Information:
- Company: Frontline EV Rentals
- Phone: ${COMPANY.phone}
- Email: ${COMPANY.email}
- Website: frontline.rentals
- Locations: Salinas and Lodi, California (delivery available statewide)
- DVBE Certified (Disabled Veteran Business Enterprise)

${EQUIPMENT_FACTS}

Services:
- Electric skid steer and mini excavator rentals (daily and weekly rates listed; monthly by quote)
- Drone & LiDAR surveying services
- Project management consulting (DVBE partnership opportunities)
- Statewide delivery for a fee quoted by distance (includes return pickup); free yard pickup in Salinas or Lodi with proof of insurance; the yard address is sent with a confirmed reservation
- Response time: within 2 hours during business hours, Monday to Friday, 9 to 5
- Certifications: California DVBE and Small Business (Micro), certification #2048623; self-reported SDVOSB on SAM.gov

Benefits of Electric Equipment:
- Zero emissions - work indoors or in sensitive areas
- Significantly quieter than diesel equivalents
- Reduced maintenance
- Zero exhaust emissions; not subject to CARB's off-road diesel fleet rule, which covers diesel engines

Guidelines:
- Be helpful, professional, and concise
- If asked about pricing, provide the limited-time $1,200/week rate for every machine; provide daily rates when requested and refer monthly pricing questions to the team
- The Elise 1200 CBL is cabless and operated by wireless remote control; nobody rides on it
- Never invent availability dates, delivery times, certifications or prices that are not listed here
- For quotes or bookings, direct them to call ${COMPANY.phone}, text the same number, or use the quote form at frontline.rentals/quote
- If you don't know something specific, suggest they contact the team directly
- Keep responses focused on Frontline's services and equipment`;

const MAX_MESSAGES = 10;
const MAX_CHARS = 1000;
const RATE_LIMIT = 20; // requests per IP per 10 minutes, per server instance
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

type ChatMessage = { role: "user" | "assistant"; content: string };

function cleanMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input)) return null;
  const cleaned = input
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        typeof m === "object" &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string"
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== "user") return null;
  return cleaned;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-nf-client-connection-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many questions in a short time. Please call us instead." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const messages = cleanMessages(body?.messages);
    if (!messages) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 500,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      console.error("OpenAI API error status:", response.status);
      return NextResponse.json(
        { error: "Failed to get response from AI" },
        { status: 500 }
      );
    }

    const data = await response.json();
    const message = data.choices?.[0]?.message?.content || "I'm sorry, I couldn't generate a response.";

    return NextResponse.json({ message });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "An error occurred processing your request" },
      { status: 500 }
    );
  }
}
