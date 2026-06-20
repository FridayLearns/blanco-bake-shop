import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
    }
    // In production this would persist to the newsletter table / ESP.
    // Simulate latency for realistic UX.
    await new Promise((r) => setTimeout(r, 450));
    return NextResponse.json({
      ok: true,
      message: "Subscribed",
      id: `nl_${Buffer.from(email).toString("base64").slice(0, 10)}`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
