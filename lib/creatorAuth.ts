import { createClient } from "@supabase/supabase-js";

export type Profession = "Cameraman" | "Photographer" | "Videographer" | "Editor";
export type CreatorStatus = "profile_incomplete" | "pending_kyc" | "live" | "rejected";
export type AdminStatus = "pending" | "approved" | "rejected";

export type CreatorEquipment = {
  cameraModel: string;
  lens: string;
  gimbal: string;
  drone: "yes" | "no";
  lights: string;
  microphone: string;
  otherEquipment: string;
};

export type CreatorEditingSoftware = {
  premierePro: boolean;
  capCut: boolean;
  inShot: boolean;
  davinciResolve: boolean;
  otherAppName: string;
};

export type CreatorProfile = {
  id: string;
  authUserId: string;
  fullName: string;
  email: string;
  phone: string;
  profession: Profession;
  address: string;
  state: string;
  pincode: string;
  maskedAadhaar: string;
  panNumber: string;
  kycReferenceId: string;
  aadhaarVerified: boolean;
  emailVerified: boolean;
  adminStatus: AdminStatus;
  status: CreatorStatus;
  equipment?: CreatorEquipment;
  editingSoftware?: CreatorEditingSoftware;
  createdAt?: string;
  updatedAt?: string;
};

export type CreatorProfileRow = {
  id: string;
  auth_user_id: string;
  full_name: string;
  email: string;
  phone: string;
  profession: Profession;
  address: string;
  state: string;
  pincode: string;
  masked_aadhaar: string;
  pan_number: string;
  kyc_reference_id: string;
  aadhaar_verified: boolean;
  email_verified: boolean;
  admin_status: AdminStatus;
  status: CreatorStatus;
  equipment: CreatorEquipment | null;
  editing_software: CreatorEditingSoftware | null;
  created_at?: string;
  updated_at?: string;
};

export function getSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return createClient(url, anonKey);
}

export function isSupabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export function maskAadhaar(aadhaar: string) {
  const digits = aadhaar.replace(/\D/g, "");
  const lastFour = digits.slice(-4);
  return `XXXX-XXXX-${lastFour || "XXXX"}`;
}

export function createKycReferenceId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `kyc_${crypto.randomUUID()}`;
  }

  return `kyc_${Date.now()}`;
}

export function canOpenCreatorDashboard(profile: CreatorProfile | null) {
  return Boolean(
    profile?.emailVerified &&
      profile.aadhaarVerified &&
      profile.adminStatus === "approved" &&
      profile.status === "live"
  );
}

export function toCreatorProfile(row: CreatorProfileRow): CreatorProfile {
  return {
    id: row.id,
    authUserId: row.auth_user_id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    profession: row.profession,
    address: row.address,
    state: row.state,
    pincode: row.pincode,
    maskedAadhaar: row.masked_aadhaar,
    panNumber: row.pan_number,
    kycReferenceId: row.kyc_reference_id,
    aadhaarVerified: row.aadhaar_verified,
    emailVerified: row.email_verified,
    adminStatus: row.admin_status,
    status: row.status,
    equipment: row.equipment ?? undefined,
    editingSoftware: row.editing_software ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
