import { NextResponse } from "next/server";
import {
  sanitizeContactInput,
  validateContactForm,
} from "@/lib/contact-validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Invalid request payload. Please check your form entries and try again.",
      },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_PAYLOAD",
        message: "Invalid enquiry payload.",
      },
      { status: 400 }
    );
  }

  const values = sanitizeContactInput(
    body as Partial<Record<"fullName" | "email" | "phone" | "subject" | "message", unknown>>
  );
  const validation = validateContactForm(values);

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please correct the highlighted fields before submitting.",
        fieldErrors: validation.errors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "Primecore Website <onboarding@resend.dev>";
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (resendApiKey && recipientEmail) {
    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: values.email,
          subject: `[Primecore Enquiry] ${values.subject}`,
          text: [
            "New website enquiry for Primecore Security Services",
            "",
            `Full Name: ${values.fullName}`,
            `Email Address: ${values.email}`,
            `Phone Number: ${values.phone}`,
            `Subject: ${values.subject}`,
            "",
            "Message:",
            values.message,
          ].join("\n"),
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            message:
              "We could not deliver your enquiry through the email service at this time. Please try again later.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message:
            "Thank you. Your enquiry has been submitted and received by Primecore Security Services.",
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_ERROR",
          message:
            "A network error prevented your enquiry from being delivered. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source: "primecore-website",
          submittedAt: new Date().toISOString(),
          ...values,
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            message:
              "The configured enquiry service did not accept the submission. Please try again later.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message:
            "Thank you. Your enquiry has been submitted and received by Primecore Security Services.",
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_ERROR",
          message:
            "Unable to reach the configured enquiry service. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      code: "SERVICE_NOT_CONFIGURED",
      message:
        "Online enquiry delivery is not yet active because the company's official email service has not been configured. Your enquiry was not submitted.",
    },
    { status: 503 }
  );
}
