import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  const payload = {
    firstName: formData.get("firstName")?.toString() ?? "",
    lastName: formData.get("lastName")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    phone: formData.get("phone")?.toString() ?? "",
    state: formData.get("state")?.toString() ?? "",
    zip: formData.get("zip")?.toString() ?? "",
    message: formData.get("message")?.toString() ?? "",
    truckId: formData.get("truckId")?.toString() ?? undefined,
    stockNumber: formData.get("stockNumber")?.toString() ?? undefined,
    returnUrl: formData.get("returnUrl")?.toString() ?? undefined,
    receivedAt: new Date().toISOString(),
  };

  const message = payload.message.trim();
  const email = payload.email.trim();
  const wantsJson = request.headers.get("accept")?.includes("application/json");

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // In a real app, you might persist this to a database or send an email.
  console.log("New contact request:", payload);

  const fallbackReturnUrl = payload.truckId
    ? `/inventory/${payload.truckId}`
    : "/contact";
  const returnUrl = payload.returnUrl ?? fallbackReturnUrl;

  if (!isValidEmail || message.length < 10) {
    const errorMsg =
      !isValidEmail
        ? "Please provide a valid email address."
        : "Message must be at least 10 characters.";

    if (wantsJson) {
      return NextResponse.json({ ok: false, error: errorMsg }, { status: 400 });
    }

    const url = new URL(returnUrl, request.url);
    url.searchParams.set("status", "error");
    return NextResponse.redirect(url);
  }

  if (wantsJson) {
    return NextResponse.json({ ok: true });
  }

  const url = new URL(returnUrl, request.url);
  url.searchParams.set("status", "success");
  return NextResponse.redirect(url);
}

