import { NextResponse } from "next/server";

export async function POST(request) {
  await request.json().catch(() => ({}));

  return NextResponse.json(
    { success: false, message: "OTP login was removed. Use email and password login." },
    { status: 410 }
  );
}
