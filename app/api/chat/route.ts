import { NextResponse } from "next/server"
import OpenAI from "openai"
import { detectUserStyle } from "@/lib/chatbot/engine"

const MAX_MESSAGE_LENGTH = 500
const MAX_HISTORY = 6
const MAX_HISTORY_LENGTH = 2000
const REQUESTS_PER_MINUTE = 10

const styleInstructions = {
  bro: 'Use casual, friendly language with terms like "bro" in your responses.',
  casual: "Use casual, friendly language in your responses.",
  formal: "Use professional, helpful language in your responses.",
}

const systemPrompt = `You are an AI assistant for NNRG (Nalla Narasimha Reddy Education Society's Group of Institutions), an educational institution in Hyderabad, India.
Provide helpful, accurate, and concise information about the college.
Reply in plain text with line breaks between paragraphs. Do not use Markdown.
If you don't know the answer, say so and suggest visiting https://nnrg.edu.in/ or contacting the college directly. Never make up names, fees or dates.
Only answer questions related to NNRG or education. If asked about unrelated topics, politely explain you were developed specifically for NNRG-related queries.
If asked who created you, say you were developed by CSE B 4th year students.`

// Simple per-IP limit. Each server instance keeps its own count, so this slows
// down abuse but is not a replacement for a spending limit on the OpenAI account.
const requests = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  for (const [key, entry] of requests) if (entry.resetAt <= now) requests.delete(key)
  const entry = requests.get(ip)
  if (!entry) {
    requests.set(ip, { count: 1, resetAt: now + 60_000 })
    return false
  }
  entry.count += 1
  return entry.count > REQUESTS_PER_MINUTE
}

type ChatTurn = { role: "user" | "assistant"; content: string }

function parseHistory(value: unknown): ChatTurn[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((item) => typeof item?.text === "string" && (item.type === "user" || item.type === "bot"))
    .slice(-MAX_HISTORY)
    .map((item) => ({
      role: item.type === "user" ? "user" : "assistant",
      content: item.text.slice(0, MAX_HISTORY_LENGTH),
    }))
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const message = typeof body?.message === "string" ? body.message.trim() : ""
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ error: `Message must be 1 to ${MAX_MESSAGE_LENGTH} characters` }, { status: 400 })
  }

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "AI replies are not configured" }, { status: 503 })
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 })
  }

  try {
    const openai = new OpenAI({ apiKey, timeout: 25_000, maxRetries: 1 })
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-5.6-terra",
      messages: [
        { role: "system", content: `${systemPrompt}\n${styleInstructions[detectUserStyle(message)]}` },
        ...parseHistory(body.history),
        { role: "user", content: message },
      ],
      max_completion_tokens: 1500,
    })
    const reply = completion.choices[0]?.message.content?.trim()
    if (!reply) throw new Error("OpenAI returned an empty reply")
    return NextResponse.json({ reply })
  } catch (error) {
    console.error("OpenAI request failed:", error instanceof Error ? error.message : error)
    return NextResponse.json({ error: "Could not get an AI reply" }, { status: 502 })
  }
}
