import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    // In production this would persist to a database and notify admissions.
    // For now we acknowledge receipt.
    return NextResponse.json({
      ok: true,
      reference: `PH-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      message: "Your message has been received. Our team will respond within one working day.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request" },
      { status: 400 }
    );
  }
}
