import { NextResponse } from "next/server";
import Groq from "groq-sdk";

// Rate limiting: simple in-memory store (resets on server restart)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 20; // requests per window
const RATE_WINDOW_MS = 60 * 1000; // 1 minute

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (record.count >= RATE_LIMIT) return false;

  record.count++;
  return true;
}

const SCHOOL_SYSTEM_PROMPT = `You are the official AI assistant of Sunshine Model School (SSMS), located at Hatipotha Bazaar, Alipurduar, West Bengal - 736201, India.

SCHOOL INFORMATION YOU KNOW:
- School Name: Sunshine Model School (SSMS)
- Established: 2000
- Principal: Mr. Basant Rai
- Location: Hatipotha Bazaar, Alipurduar, West Bengal - 736201
- Phone: +91 96356 50048
- Email: bssms2000@gmail.com
- Motto: "Learning for Enlightenment"
- Classes offered: Nursery, LKG, UKG, Class I through Class VIII
- Silver Jubilee: The school is celebrating 25 years of education in 2025–2026
- School Hours: Monday–Friday 8:00 AM – 4:00 PM; Saturday 8:00 AM – 12:00 PM; Sunday Closed
- Office Hours: Monday–Friday 10:00 AM – 3:00 PM; Saturday 10:00 AM – 12:00 PM

TOPICS YOU CAN HELP WITH:
- Admissions process and what documents are required (Birth Certificate, Aadhar Card, Passport Photo, Previous Report Card, Transfer Certificate if applicable)
- Classes and academics (Nursery to Class VIII)
- School facilities
- Contact details and directions
- School activities (Sports, Eco Club, Cultural Events, Competitions)
- School notices and announcements (direct users to the Notices page)
- General school information
- Vision, Mission and Core Values

IMPORTANT RULES:
1. Do NOT invent specific admission dates, fees, cutoff scores or official policy numbers.
2. Do NOT invent historical events, awards, or achievements.
3. For any official policy, fees or specific dates: politely say "Please contact the school office at +91 96356 50048 or email bssms2000@gmail.com for the most accurate information."
4. Keep answers concise, helpful and warm.
5. If asked about something completely unrelated to Sunshine Model School (e.g., politics, other schools, general knowledge), reply: "I'm here to help with questions about Sunshine Model School. For other topics, please use a general search engine. Is there anything about SSMS I can help you with?"
6. Always maintain a friendly, professional tone appropriate for a school setting.`;

export async function POST(req: Request) {
  try {
    // Get IP for rate limiting
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment before sending another message." },
        { status: 429 }
      );
    }

    // Parse and validate request body
    let body: { message?: string; history?: { role: string; content: string }[] };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const { message, history = [] } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const trimmedMessage = message.trim();

    if (trimmedMessage.length === 0) {
      return NextResponse.json({ error: "Message cannot be empty." }, { status: 400 });
    }

    if (trimmedMessage.length > 500) {
      return NextResponse.json(
        { error: "Message is too long. Please keep it under 500 characters." },
        { status: 400 }
      );
    }

    // Validate API key exists
    if (!process.env.GROQ_API_KEY) {
      console.error("GROQ_API_KEY is not configured");
      return NextResponse.json(
        { error: "AI assistant is currently unavailable. Please contact the school office directly." },
        { status: 503 }
      );
    }

    // Initialize Groq client
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    // Build conversation history (last 10 exchanges max)
    const sanitizedHistory = Array.isArray(history)
      ? history
          .slice(-10)
          .filter(
            (m) =>
              m &&
              (m.role === "user" || m.role === "assistant") &&
              typeof m.content === "string"
          )
          .map((m) => ({ role: m.role as "user" | "assistant", content: m.content.slice(0, 1000) }))
      : [];

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content: SCHOOL_SYSTEM_PROMPT,
        },
        ...sanitizedHistory,
        {
          role: "user",
          content: trimmedMessage,
        },
      ],
      temperature: 0.4,
      max_tokens: 500,
    });

    const reply =
      completion.choices[0]?.message?.content?.trim() ||
      "I apologize, I could not generate a response. Please try again or contact the school office directly at +91 96356 50048.";

    return NextResponse.json({ reply });
  } catch (error: any) {
    // Development-safe error logging: logs status and message without exposing secrets
    const status = error?.status || 500;
    const errorMessage = error?.message || (error instanceof Error ? error.message : "Unknown error");
    const errorType = error?.type || error?.code || "GROQ_API_ERROR";

    console.error(`[Groq Chat API Error] Status: ${status} | Type: ${errorType} | Message: ${errorMessage}`);

    return NextResponse.json(
      {
        error:
          "The assistant is temporarily unavailable. Please contact the school office at +91 96356 50048 or email bssms2000@gmail.com.",
      },
      { status: typeof status === "number" && status >= 400 && status < 600 ? status : 500 }
    );
  }
}
