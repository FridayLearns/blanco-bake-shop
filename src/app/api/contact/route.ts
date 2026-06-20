import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const b = await req.json().catch(() => null);
    const { name, email, subject, message } = b ?? {};
    if (!name || name.trim().length < 2)
      return NextResponse.json({ ok: false, error: "Please add your name." }, { status: 400 });
    if (!email || !EMAIL_RE.test(email))
      return NextResponse.json({ ok: false, error: "Valid email required." }, { status: 400 });
    if (!message || message.trim().length < 10)
      return NextResponse.json({ ok: false, error: "Message is too short." }, { status: 400 });

    await new Promise((res) => setTimeout(res, 500));
    return NextResponse.json({
      ok: true,
      ticketId: `MSG-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
