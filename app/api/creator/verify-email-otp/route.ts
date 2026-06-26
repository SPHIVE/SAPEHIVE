import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { getSupabaseAdminClient } from "@/lib/supabaseServer";

function hashOtp(email: string, otp: string) {
  return createHash("sha256")
    .update(`${email.toLowerCase()}:${otp}:${process.env.OTP_SECRET ?? "sapehive-dev-secret"}`)
    .digest("hex");
}

export async function POST(request: Request) {
  const { email, otp } = (await request.json()) as {
    email?: string;
    otp?: string;
  };

  if (!email || !otp) {
    return NextResponse.json({ error: "Email and OTP are required." }, { status: 400 });
  }

  const normalizedEmail = email.toLowerCase();
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return NextResponse.json({ error: "Supabase server env is missing." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("creator_email_otps")
    .select("*")
    .eq("email", normalizedEmail)
    .is("consumed_at", null)
    .gt("expires_at", new Date().toISOString())
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ error: "OTP expired. Please request a new code." }, { status: 400 });
  }

  if (data.otp_hash !== hashOtp(normalizedEmail, otp.trim())) {
    return NextResponse.json({ error: "Invalid OTP." }, { status: 400 });
  }

  await supabase
    .from("creator_email_otps")
    .update({ consumed_at: new Date().toISOString() })
    .eq("id", data.id);

  await supabase
    .from("creator_profiles")
    .update({ email_verified: true, updated_at: new Date().toISOString() })
    .eq("email", normalizedEmail);

  return NextResponse.json({ verified: true });
}
