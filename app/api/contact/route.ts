import { NextResponse } from "next/server";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .slice(0, 5000)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: "contact@frontline.rentals",
        to: "alex@frontline.rentals",
        subject: `Contact Form: ${String(data.subject ?? "").slice(0, 150)}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <ul>
            <li><strong>Name:</strong> ${escapeHtml(data.name)}</li>
            <li><strong>Email:</strong> ${escapeHtml(data.email)}</li>
            <li><strong>Phone:</strong> ${escapeHtml(data.phone || "N/A")}</li>
            <li><strong>Subject:</strong> ${escapeHtml(data.subject)}</li>
          </ul>
          <h3>Message</h3>
          <p>${escapeHtml(data.message)}</p>
        `,
      });
    } else {
      console.log("Contact form received; RESEND_API_KEY not set, so no email was sent");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit contact form" },
      { status: 500 }
    );
  }
}
