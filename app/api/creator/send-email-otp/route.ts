import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { Resend } from "resend";
import { getSupabaseAdminClient } from "@/lib/supabaseServer";

function hashOtp(email: string, otp: string) {
  return createHash("sha256")
    .update(`${email.toLowerCase()}:${otp}:${process.env.OTP_SECRET ?? "sapehive-dev-secret"}`)
    .digest("hex");
}

export async function POST(request: Request) {
  const { email } = (await request.json()) as { email?: string };

  if (!email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const normalizedEmail = email.toLowerCase();
  const apiKey = process.env.RESEND_API_KEY;
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return NextResponse.json({ error: "Supabase server env is missing." }, { status: 500 });
  }

  if (!apiKey) {
    return NextResponse.json({ error: "RESEND_API_KEY is required to send email OTP." }, { status: 500 });
  }

  const { error } = await supabase.from("creator_email_otps").insert({
    email: normalizedEmail,
    otp_hash: hashOtp(normalizedEmail, otp),
    expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    consumed_at: null
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "Sapehive <onboarding@resend.dev>",
    to: email,
    subject: "Your Sapehive creator login OTP",
    html: `<p>Your Sapehive creator login OTP is <strong>${otp}</strong>.</p><p>This code expires in 10 minutes.</p>`
  });

  return NextResponse.json({ sent: true, expiresInMinutes: 10 });
}
