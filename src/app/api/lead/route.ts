import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, quizAnswers } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // TODO: Integrate with your CRM, email service, or Google Sheets
    // For now, log the lead
    console.log("New lead captured:", {
      name,
      email,
      phone: phone || "not provided",
      quizAnswers,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to process lead" },
      { status: 500 }
    );
  }
}
