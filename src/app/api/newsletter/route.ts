import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  const email = (formData.get("email")?.toString() ?? "").trim();
  const returnUrl = formData.get("returnUrl")?.toString() ?? "/";

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const url = new URL(returnUrl, request.url);
  url.searchParams.set("newsletter", isValidEmail ? "success" : "error");

  if (!isValidEmail) {
    return NextResponse.redirect(url);
  }

  // In a real app you'd persist this (DB/CRM) and/or send a confirmation email.
  console.log("Newsletter signup:", { email, receivedAt: new Date().toISOString() });

  return NextResponse.redirect(url);
}

