import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { sendContactEmailToGmail } from "@/lib/mailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    // Silent honeypot check for automated bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, emailSent: false, message: "Transmission received." },
        { status: 201 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject =
      typeof body.subject === "string" && body.subject.trim().length > 0
        ? body.subject.trim()
        : null;
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 1 || name.length > 120) {
      return NextResponse.json(
        { error: "Please enter a valid name (1-120 characters)." },
        { status: 400 }
      );
    }

    if (email.length < 3 || email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subject && subject.length > 200) {
      return NextResponse.json(
        { error: "Subject must be 200 characters or fewer." },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 2000) {
      return NextResponse.json(
        { error: "Message must be between 5 and 2000 characters." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();

    // Note: Do NOT chain .select() here because anon RLS grants INSERT-only access.
    const { error } = await supabase.from("contact_messages").insert([
      {
        name,
        email,
        subject,
        message,
        source: "contact_station",
      },
    ]);

    if (error) {
      console.error("Supabase insert error:", error.message, error.code);
      return NextResponse.json(
        { error: "Unable to dispatch your message right now. Please try again later." },
        { status: 500 }
      );
    }

    // Attempt Gmail notification delivery after persisting safely in Supabase
    let emailSent = false;
    try {
      const mailResult = await sendContactEmailToGmail({
        name,
        email,
        subject,
        message,
      });
      emailSent = mailResult.sent;
      if (!mailResult.sent && mailResult.reason) {
        console.info("Gmail dispatch skipped:", mailResult.reason);
      }
    } catch (mailErr) {
      console.error("Gmail SMTP send failed:", mailErr);
    }

    return NextResponse.json(
      {
        ok: true,
        emailSent,
        message: emailSent
          ? "Message stored in Supabase and sent straight to Sonal's Gmail!"
          : "Message stored safely! (Add GMAIL_APP_PASSWORD to activate live Gmail email forwarding.)",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Invalid request or server configuration issue." },
      { status: 500 }
    );
  }
}
