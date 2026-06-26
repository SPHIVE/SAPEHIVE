import { NextResponse } from "next/server";
import { toCreatorProfile, type CreatorProfileRow } from "@/lib/creatorAuth";
import { getSupabaseAdminClient } from "@/lib/supabaseServer";

export async function GET() {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return NextResponse.json({ error: "Supabase server env is missing." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("creator_profiles")
    .select("*")
    .eq("admin_status", "pending")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    creators: (data as CreatorProfileRow[]).map(toCreatorProfile)
  });
}

export async function PATCH(request: Request) {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return NextResponse.json({ error: "Supabase server env is missing." }, { status: 500 });
  }

  const { id, action } = (await request.json()) as {
    id?: string;
    action?: "approve" | "reject";
  };

  if (!id || !action) {
    return NextResponse.json({ error: "Creator id and review action are required." }, { status: 400 });
  }

  const approved = action === "approve";
  const { data, error } = await supabase
    .from("creator_profiles")
    .update({
      admin_status: approved ? "approved" : "rejected",
      status: approved ? "live" : "rejected",
      aadhaar_verified: approved,
      updated_at: new Date().toISOString()
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    creator: toCreatorProfile(data as CreatorProfileRow)
  });
}
