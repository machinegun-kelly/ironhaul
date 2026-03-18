import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  const payload = {
    name: formData.get("name")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    phone: formData.get("phone")?.toString() ?? "",
    make: formData.get("make")?.toString() ?? "",
    model: formData.get("model")?.toString() ?? "",
    year: formData.get("year")?.toString() ?? "",
    mileage: formData.get("mileage")?.toString() ?? "",
    message: formData.get("message")?.toString() ?? "",
    receivedAt: new Date().toISOString(),
  };

  // In a real app, you would persist this and/or send to a CRM.
  console.log("New sell-your-truck request:", payload);

  return NextResponse.json({ ok: true });
}

