import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  const name = formData.get("name")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const phone = formData.get("phone")?.toString().trim() ?? "";
  const make = formData.get("make")?.toString().trim() ?? "";
  const model = formData.get("model")?.toString().trim() ?? "";
  const year = formData.get("year")?.toString().trim() ?? "";
  const mileage = formData.get("mileage")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const returnUrl = "/sell-your-truck";

  const isValid =
    name.length >= 2 &&
    isValidEmail &&
    make.length >= 2 &&
    model.length >= 1 &&
    year.length >= 4 &&
    mileage.length >= 1 &&
    message.length >= 10;

  if (!isValid) {
    const url = new URL(returnUrl, request.url);
    url.searchParams.set("status", "error");
    return NextResponse.redirect(url);
  }

  // In a real app, you'd persist this and notify sales/buyers.
  console.log("New sell-truck request:", {
    name,
    email,
    phone,
    make,
    model,
    year,
    mileage,
    message,
    receivedAt: new Date().toISOString(),
  });

  const url = new URL(returnUrl, request.url);
  url.searchParams.set("status", "success");
  return NextResponse.redirect(url);
}

