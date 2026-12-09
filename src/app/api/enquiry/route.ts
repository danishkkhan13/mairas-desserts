import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { BRAND } from "@/lib/constants";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  occasion?: string;
  item?: string;
  quantity?: string;
  eventDate?: string;
  message?: string;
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
  try {
    const body = (await request.json()) as EnquiryPayload;

    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const occasion = (body.occasion ?? "General Enquiry").trim();
    const item = (body.item ?? "Assorted Desserts & Chocolates").trim();
    const quantity = (body.quantity ?? "Not specified").trim();
    const eventDate = (body.eventDate ?? "Flexible").trim();
    const message = (body.message ?? "").trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, phone number, and enquiry details." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const targetEmail = process.env.ENQUIRY_TO_EMAIL || BRAND.email;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: "Email service is not configured. Please contact us on WhatsApp." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const htmlBody = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #FFF9FA; border: 1px solid #F2DBE1; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #FADADD 0%, #F4B8C8 100%); padding: 24px 28px; text-align: center; border-bottom: 1px solid #F2DBE1;">
          <h1 style="margin: 0; font-size: 26px; color: #231416; font-family: Georgia, serif;">Maira's Desserts &amp; Chocolates</h1>
          <p style="margin: 6px 0 0; font-size: 13px; color: #4D3034; letter-spacing: 0.08em; text-transform: uppercase;">New Website Enquiry</p>
        </div>
        <div style="padding: 24px 28px; color: #231416;">
          <p style="margin: 0 0 16px; font-size: 14px; color: #5C383B;">Received on ${escapeHtml(submittedAt)} (IST)</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1; font-weight: 600; width: 36%; color: #4D3034;">Customer Name</td>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1; font-weight: 600; color: #4D3034;">Phone / WhatsApp</td>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1;"><a href="tel:${escapeHtml(phone)}" style="color: #C95879; text-decoration: none; font-weight: 600;">${escapeHtml(phone)}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1; font-weight: 600; color: #4D3034;">Customer Email</td>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1;">${email ? escapeHtml(email) : "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1; font-weight: 600; color: #4D3034;">Enquiry Type</td>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1;">${escapeHtml(occasion)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1; font-weight: 600; color: #4D3034;">Item / Flavour</td>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1;">${escapeHtml(item)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1; font-weight: 600; color: #4D3034;">Quantity / Box Size</td>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1;">${escapeHtml(quantity)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1; font-weight: 600; color: #4D3034;">Preferred Date</td>
              <td style="padding: 10px 12px; border-bottom: 1px solid #F2DBE1;">${escapeHtml(eventDate)}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background: #FFFFFF; border: 1px solid #F2DBE1; border-radius: 12px;">
            <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #C95879;">Customer Message</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
        <div style="background: #FDF0F3; padding: 14px 28px; text-align: center; font-size: 12px; color: #7A5C60;">
          Maira's Desserts &amp; Chocolates &bull; A Little Sweetness, A Lot of Love
        </div>
      </div>
    `;

    const textBody = [
      `New Enquiry — Maira's Desserts & Chocolates`,
      `Received: ${submittedAt} (IST)`,
      ``,
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Enquiry Type: ${occasion}`,
      `Item / Flavour: ${item}`,
      `Quantity / Box Size: ${quantity}`,
      `Preferred Date: ${eventDate}`,
      ``,
      `Message:`,
      message,
    ].join("\n");

    await transporter.sendMail({
      from: `"Maira's Desserts & Chocolates" <${smtpUser}>`,
      to: targetEmail,
      replyTo: email || undefined,
      subject: `New Enquiry from ${name} — ${item}`,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been sent successfully!",
    });
  } catch (error) {
    console.error("Enquiry email error:", error);
    return NextResponse.json(
      { error: "Unable to send email right now. Please try WhatsApp below." },
      { status: 500 }
    );
  }
}
