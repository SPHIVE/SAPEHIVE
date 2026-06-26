import { NextResponse } from "next/server";
import {
  createKycReferenceId,
  maskAadhaar,
  toCreatorProfile,
  type CreatorEditingSoftware,
  type CreatorEquipment,
  type CreatorProfileRow,
  type Profession
} from "@/lib/creatorAuth";
import { getAuthenticatedUser } from "@/lib/supabaseServer";

type ProfilePayload = {
  fullName: string;
  email: string;
  phone: string;
  profession: Profession;
  address: string;
  state: string;
  pincode: string;
  aadhaar: string;
  panNumber: string;
  equipment?: CreatorEquipment;
  editingSoftware?: CreatorEditingSoftware;
};

export async function GET(request: Request) {
  const auth = await getAuthenticatedUser(request);

  if (auth.error || !auth.supabase || !auth.user) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { data, error } = await auth.supabase
    .from("creator_profiles")
    .select("*")
    .eq("auth_user_id", auth.user.id)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    profile: data ? toCreatorProfile(data as CreatorProfileRow) : null
  });
}

export async function POST(request: Request) {
  const auth = await getAuthenticatedUser(request);

  if (auth.error || !auth.supabase || !auth.user) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const payload = (await request.json()) as ProfilePayload;
  const email = (payload.email || auth.user.email || "").toLowerCase();

  if (!payload.fullName || !email || !payload.phone || !payload.profession || !payload.aadhaar) {
    return NextResponse.json({ error: "Required profile fields are missing." }, { status: 400 });
  }

  const row = {
    auth_user_id: auth.user.id,
    full_name: payload.fullName,
    email,
    phone: payload.phone,
    profession: payload.profession,
    address: payload.address,
    state: payload.state,
    pincode: payload.pincode,
    masked_aadhaar: maskAadhaar(payload.aadhaar),
    pan_number: payload.panNumber.toUpperCase(),
    kyc_reference_id: createKycReferenceId(),
    aadhaar_verified: false,
    email_verified: Boolean(auth.user.email_confirmed_at || auth.user.confirmed_at),
    admin_status: "pending",
    status: "pending_kyc",
    equipment: payload.profession === "Editor" ? null : payload.equipment ?? null,
    editing_software: payload.profession === "Editor" ? payload.editingSoftware ?? null : null,
    updated_at: new Date().toISOString()
  };

  // Raw Aadhaar is intentionally never written to Supabase.
  const { data, error } = await auth.supabase
    .from("creator_profiles")
    .upsert(row, { onConflict: "auth_user_id" })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    message: "Your profile is pending admin approval.",
    profile: toCreatorProfile(data as CreatorProfileRow)
  });
}
