import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const attempts = new Map<string, { count: number; resetAt: number }>();

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isRateLimited(identifier: string) {
  const now = Date.now();
  const current = attempts.get(identifier);

  if (!current || current.resetAt < now) {
    attempts.set(identifier, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }

  current.count += 1;
  return current.count > 5;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });
  }

  const identifier =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(identifier)) {
    return NextResponse.json(
      { message: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.name, 80);
  const email = clean(body.email, 160);
  const company = clean(body.company, 120);
  const service = clean(body.service, 100);
  const details = clean(body.details, 3000);
  const website = clean(body.website, 200);

  if (website) {
    return NextResponse.json({ message: "Message received." });
  }

  if (
    name.length < 2 ||
    !emailPattern.test(email) ||
    !service ||
    details.length < 20
  ) {
    return NextResponse.json(
      { message: "Please complete all required fields with valid details." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        fallback: true,
        message: "Email delivery is not configured yet.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const to = process.env.CONTACT_TO_EMAIL || "admeltech@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL || "Admel Website <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `New Admel enquiry: ${service}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not provided"}`,
      `Service: ${service}`,
      "",
      "Project details:",
      details,
    ].join("\n"),
  });

  if (error) {
    return NextResponse.json(
      {
        fallback: true,
        message: "Email delivery failed. Please send your message directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ message: "Message sent." });
}

