import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const { productId, authorName, rating, title, comment } = body ?? {};
    if (!productId || typeof productId !== "string") {
      return NextResponse.json({ ok: false, error: "Missing product." }, { status: 400 });
    }
    if (!authorName || typeof authorName !== "string" || authorName.trim().length < 2) {
      return NextResponse.json({ ok: false, error: "Please add your name." }, { status: 400 });
    }
    const r = Number(rating);
    if (!Number.isFinite(r) || r < 1 || r > 5) {
      return NextResponse.json({ ok: false, error: "Rating must be 1–5." }, { status: 400 });
    }
    if (!title || typeof title !== "string" || title.trim().length < 3) {
      return NextResponse.json({ ok: false, error: "Please add a title." }, { status: 400 });
    }
    if (!comment || typeof comment !== "string" || comment.trim().length < 10) {
      return NextResponse.json({ ok: false, error: "Review is too short." }, { status: 400 });
    }
    await new Promise((res) => setTimeout(res, 500));
    return NextResponse.json({
      ok: true,
      review: {
        id: `rev_${Date.now()}`,
        productId,
        authorName: authorName.trim(),
        rating: r,
        title: title.trim(),
        comment: comment.trim(),
        helpful: 0,
        verified: true,
        date: new Date().toISOString(),
      },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
