import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const b = await req.json().catch(() => null);
    const { name, email, phone, classId, classTitle, date, seats } = b ?? {};
    if (!name || name.trim().length < 2)
      return NextResponse.json({ ok: false, error: "Please add your name." }, { status: 400 });
    if (!email || !EMAIL_RE.test(email))
      return NextResponse.json({ ok: false, error: "Valid email required." }, { status: 400 });
    if (!classId || !date)
      return NextResponse.json({ ok: false, error: "Pick a class and date." }, { status: 400 });
    const s = Number(seats);
    if (!Number.isFinite(s) || s < 1 || s > 4)
      return NextResponse.json({ ok: false, error: "1–4 seats per booking." }, { status: 400 });

    await new Promise((res) => setTimeout(res, 600));
    return NextResponse.json({
      ok: true,
      bookingId: `CLS-${Date.now().toString(36).toUpperCase()}`,
      summary: { name, classTitle, date, seats: s },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
