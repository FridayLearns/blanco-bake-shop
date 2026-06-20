import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s-]{6,}$/;

export async function POST(req: NextRequest) {
  try {
    const b = await req.json().catch(() => null);
    const { name, email, phone, size, flavor, frosting, occasion, message, servings, deliveryDate } = b ?? {};
    if (!name || name.trim().length < 2)
      return NextResponse.json({ ok: false, error: "Please add your name." }, { status: 400 });
    if (!email || !EMAIL_RE.test(email))
      return NextResponse.json({ ok: false, error: "Valid email required." }, { status: 400 });
    if (!phone || !PHONE_RE.test(phone))
      return NextResponse.json({ ok: false, error: "Valid phone required." }, { status: 400 });
    if (!size || !flavor || !frosting)
      return NextResponse.json({ ok: false, error: "Please complete cake spec." }, { status: 400 });
    if (!deliveryDate)
      return NextResponse.json({ ok: false, error: "Please pick a delivery date." }, { status: 400 });

    const d = new Date(deliveryDate);
    const lead = new Date();
    lead.setDate(lead.getDate() + 3);
    if (d.getTime() < lead.getTime())
      return NextResponse.json(
        { ok: false, error: "Custom cakes need at least 72 hours lead time." },
        { status: 400 }
      );

    await new Promise((res) => setTimeout(res, 600));
    return NextResponse.json({
      ok: true,
      orderId: `BCO-${Date.now().toString(36).toUpperCase()}`,
      summary: { name, size, flavor, frosting, occasion, servings, deliveryDate, message },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
