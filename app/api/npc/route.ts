import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { message } = await req.json();
  // Simple echo NPC for now
  const reply = `NPC echoes: ${message}`;
  return NextResponse.json({ reply });
}
