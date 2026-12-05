import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (subject.length > 0 && subject.length < 2) {
    fieldErrors.subject = "Subject must be at least 2 characters.";
  }

  if (message.length < 10) {
    fieldErrors.message = "Please share at least 10 characters about your project or inquiry.";
  } else if (message.length > 3000) {
    fieldErrors.message = "Message must be 3000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Optional webhook forwarding for production deployments
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject: subject || "Portfolio Inquiry",
          message,
          receivedAt: new Date().toISOString(),
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Message delivery service is temporarily unavailable. Please reach out directly via email or WhatsApp.",
          },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to reach the notification service right now. Please try emailing directly.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Thank you for reaching out. Your inquiry has been received.",
    },
    { status: 200 }
  );
}
