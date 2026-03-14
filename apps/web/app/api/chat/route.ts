import { generateResponse } from "@/lib/rag";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  if (message.length > 1000) {
    return NextResponse.json(
      { error: "Message too long (max 1000 characters)" },
      { status: 400 },
    );
  }

  const response = generateResponse(message);

  return NextResponse.json({
    role: "assistant" as const,
    content: response,
    timestamp: Date.now(),
  });
}
