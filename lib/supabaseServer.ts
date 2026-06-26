import { createClient } from "@supabase/supabase-js";

export function getSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}

export async function getAuthenticatedUser(request: Request) {
  const supabase = getSupabaseAdminClient();
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");

  if (!supabase) {
    return { error: "Supabase server env is missing.", status: 500 as const, user: null, supabase: null };
  }

  if (!token) {
    return { error: "Creator session is required.", status: 401 as const, user: null, supabase };
  }

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) {
    return { error: "Invalid creator session.", status: 401 as const, user: null, supabase };
  }

  return { error: null, status: 200 as const, user: data.user, supabase };
}
