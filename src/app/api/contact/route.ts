import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { portfolioConfig } from "@/config/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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
    fieldErrors.message =
      "Please share at least 10 characters about your project or inquiry.";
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

  const recipientEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || portfolioConfig.contact.email;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!smtpUser && !smtpPass && !webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        error: `Email delivery is not configured yet. Please reach out directly at ${recipientEmail} or via WhatsApp.`,
      },
      { status: 503 }
    );
  }

  if (smtpUser && smtpPass) {
    const safeName = sanitizeHeaderValue(name);
    const safeSubject = sanitizeHeaderValue(subject || "Portfolio Inquiry");
    const submittedAt = new Date().toISOString();

    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${safeName.replace(/"/g, "")} via Portfolio" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `[Portfolio Inquiry] ${safeSubject} — ${safeName}`,
        text: [
          "New Portfolio Contact Form Submission",
          "--------------------------------------",
          `Name: ${safeName}`,
          `Email: ${email}`,
          `Topic: ${safeSubject}`,
          `Received At: ${submittedAt}`,
          "",
          "Message:",
          message,
        ].join("\n"),
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #151515; max-width: 600px;">
            <h2 style="margin: 0 0 12px; font-size: 18px; border-bottom: 1px solid #e2e2dc; padding-bottom: 8px;">
              New Portfolio Inquiry
            </h2>
            <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
            <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
            <p style="margin: 6px 0;"><strong>Topic:</strong> ${escapeHtml(safeSubject)}</p>
            <p style="margin: 6px 0; color: #777777; font-size: 12px;"><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
            <div style="margin-top: 16px; padding: 14px; background: #f1f1ed; border: 1px solid #e2e2dc; white-space: pre-wrap;">${escapeHtml(message)}</div>
          </div>
        `,
      });
    } catch (err) {
      console.error("Failed to send contact email via SMTP:", err);
      return NextResponse.json(
        {
          ok: false,
          error: `Unable to send your message right now. Please email ${recipientEmail} directly or reach out via WhatsApp.`,
        },
        { status: 502 }
      );
    }
  } else if ((smtpUser && !smtpPass) || (!smtpUser && smtpPass)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Email server configuration is incomplete. Please contact ${recipientEmail} directly.`,
      },
      { status: 503 }
    );
  }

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
          to: recipientEmail,
          receivedAt: new Date().toISOString(),
        }),
      });

      if (!forwardRes.ok && !(smtpUser && smtpPass)) {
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
      if (!(smtpUser && smtpPass)) {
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
  }

  return NextResponse.json(
    {
      ok: true,
      message: `Thank you for reaching out. Your inquiry has been sent to ${recipientEmail}.`,
    },
    { status: 200 }
  );
}
