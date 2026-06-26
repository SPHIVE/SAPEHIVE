"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Icon } from "./Icon";
import {
  canOpenCreatorDashboard,
  getSupabaseBrowserClient,
  isSupabaseConfigured,
  type CreatorProfile,
  type Profession
} from "@/lib/creatorAuth";

type FlowMode = "signup" | "profile" | "login" | "pending" | "dashboard" | "admin";

type ProfileForm = {
  fullName: string;
  email: string;
  phone: string;
  profession: Profession;
  address: string;
  state: string;
  pincode: string;
  aadhaar: string;
  panNumber: string;
  cameraModel: string;
  lens: string;
  gimbal: string;
  drone: "yes" | "no";
  lights: string;
  microphone: string;
  otherEquipment: string;
  premierePro: boolean;
  capCut: boolean;
  inShot: boolean;
  davinciResolve: boolean;
  otherAppName: string;
};

const professions: Profession[] = ["Cameraman", "Photographer", "Videographer", "Editor"];

const initialProfileForm: ProfileForm = {
  fullName: "",
  email: "",
  phone: "",
  profession: "Photographer",
  address: "",
  state: "",
  pincode: "",
  aadhaar: "",
  panNumber: "",
  cameraModel: "",
  lens: "",
  gimbal: "",
  drone: "no",
  lights: "",
  microphone: "",
  otherEquipment: "",
  premierePro: false,
  capCut: false,
  inShot: false,
  davinciResolve: false,
  otherAppName: ""
};

async function getAccessToken() {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return null;

  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

async function authedFetch(path: string, init: RequestInit = {}) {
  const token = await getAccessToken();
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return fetch(path, { ...init, headers });
}

function AuthShell({
  mode,
  children
}: {
  mode: FlowMode;
  children: React.ReactNode;
}) {
  const kicker =
    mode === "admin"
      ? "Admin Review"
      : mode === "dashboard"
        ? "Creator Dashboard"
        : mode === "pending"
          ? "Approval Pending"
          : "Creator Authentication";

  return (
    <section className="creator-auth-shell">
      <div className="creator-auth-bg" aria-hidden="true" />
      <div className="creator-auth-wrap container">
        <motion.div
          className="creator-auth-card"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
        >
          <div className="creator-auth-hero">
            <span className="auth-kicker">{kicker}</span>
            <div className="auth-brand-lockup">
              <span className="auth-logo-orb">
                <Icon name="camera" />
              </span>
              <div>
                <h1>Sapehive Creator Access</h1>
                <p>
                  Premium onboarding for India's photographers, videographers,
                  cameramen and editors.
                </p>
              </div>
            </div>
          </div>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = true,
  autoComplete,
  readOnly = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  readOnly?: boolean;
}) {
  return (
    <label className="premium-field">
      <input
        type={type}
        value={value}
        required={required}
        readOnly={readOnly}
        autoComplete={autoComplete}
        placeholder=" "
        onChange={(event) => onChange(event.target.value)}
      />
      <span>{label}</span>
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  children
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="premium-field premium-select">
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
      <span>{label}</span>
    </label>
  );
}

function ConfigNotice() {
  return (
    <div className="success-banner">
      Supabase env is required: NEXT_PUBLIC_SUPABASE_URL,
      NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.
    </div>
  );
}

function SignupFlow() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const supabaseReady = isSupabaseConfigured();

  async function handleGoogleSignup() {
    setLoading(true);
    setMessage("");

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setLoading(false);
      setMessage("Supabase Auth is not configured.");
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/creator/complete-profile`
      }
    });

    if (error) {
      setLoading(false);
      setMessage(error.message);
    }
  }

  return (
    <AuthShell mode="signup">
      <div className="auth-two-column">
        <div className="auth-copy-panel">
          <span className="status-pill gold">Google Signup</span>
          <h2>Join Sapehive as Creator</h2>
          <p>
            Sign up with Google, then complete your profile and wait for admin
            approval before your creator dashboard unlocks.
          </p>
          <div className="auth-step-grid">
            <span>Supabase Google Auth</span>
            <span>Profile details</span>
            <span>Manual KYC review</span>
            <span>Admin approval</span>
          </div>
        </div>
        <div className="auth-action-panel">
          {!supabaseReady ? <ConfigNotice /> : null}
          <button className="google-auth-button" type="button" onClick={handleGoogleSignup} disabled={loading}>
            <span>G</span>
            {loading ? "Connecting Google..." : "Continue with Google"}
          </button>
          <a className="gold-auth-button" href="/creator/login">
            Already a creator? Login
          </a>
          {message ? <p className="auth-note">{message}</p> : null}
        </div>
      </div>
    </AuthShell>
  );
}

function CompleteProfileFlow() {
  const router = useRouter();
  const [form, setForm] = useState<ProfileForm>(initialProfileForm);
  const [profile, setProfile] = useState<CreatorProfile | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const isEditor = form.profession === "Editor";

  useEffect(() => {
    async function hydrate() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setSessionReady(false);
        return;
      }

      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        setSessionReady(false);
        return;
      }

      setSessionReady(true);
      setForm((current) => ({
        ...current,
        email: data.user.email ?? current.email,
        fullName: (data.user.user_metadata?.full_name as string | undefined) ?? current.fullName
      }));
    }

    hydrate();
  }, []);

  function updateForm<K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submitProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const payload = {
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      profession: form.profession,
      address: form.address,
      state: form.state,
      pincode: form.pincode,
      aadhaar: form.aadhaar,
      panNumber: form.panNumber,
      equipment: isEditor
        ? undefined
        : {
            cameraModel: form.cameraModel,
            lens: form.lens,
            gimbal: form.gimbal,
            drone: form.drone,
            lights: form.lights,
            microphone: form.microphone,
            otherEquipment: form.otherEquipment
          },
      editingSoftware: isEditor
        ? {
            premierePro: form.premierePro,
            capCut: form.capCut,
            inShot: form.inShot,
            davinciResolve: form.davinciResolve,
            otherAppName: form.otherAppName
          }
        : undefined
    };

    const response = await authedFetch("/api/creator/profile", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const data = (await response.json()) as { error?: string; message?: string; profile?: CreatorProfile };
    setLoading(false);

    if (!response.ok || !data.profile) {
      setMessage(data.error ?? "Could not save creator profile.");
      return;
    }

    setProfile(data.profile);
    setMessage(data.message ?? "Your profile is pending admin approval.");
  }

  if (!isSupabaseConfigured()) {
    return (
      <AuthShell mode="profile">
        <ConfigNotice />
      </AuthShell>
    );
  }

  return (
    <AuthShell mode="profile">
      {!sessionReady ? (
        <div className="kyc-panel">
          <h2>Creator session required</h2>
          <p>Please sign up with Google first, then complete your creator profile.</p>
          <a className="gold-auth-button" href="/creator/signup">
            Go to creator signup
          </a>
        </div>
      ) : !profile ? (
        <form className="creator-profile-form" onSubmit={submitProfile}>
          <div className="form-section-title">
            <h2>Complete Creator Profile</h2>
            <p>
              Aadhaar is masked before storage. For now Sapehive uses manual/admin
              KYC review instead of real UIDAI OTP.
            </p>
          </div>

          <div className="creator-form-grid">
            <Field label="Full name" value={form.fullName} onChange={(value) => updateForm("fullName", value)} autoComplete="name" />
            <Field label="Email" value={form.email} onChange={(value) => updateForm("email", value)} type="email" autoComplete="email" readOnly />
            <Field label="Phone number" value={form.phone} onChange={(value) => updateForm("phone", value)} type="tel" autoComplete="tel" />
            <SelectField label="Profession" value={form.profession} onChange={(value) => updateForm("profession", value as Profession)}>
              {professions.map((profession) => (
                <option key={profession} value={profession}>
                  {profession}
                </option>
              ))}
            </SelectField>
            <Field label="Address" value={form.address} onChange={(value) => updateForm("address", value)} autoComplete="street-address" />
            <Field label="State" value={form.state} onChange={(value) => updateForm("state", value)} autoComplete="address-level1" />
            <Field label="Pincode" value={form.pincode} onChange={(value) => updateForm("pincode", value)} autoComplete="postal-code" />
            <Field label="Aadhaar number" value={form.aadhaar} onChange={(value) => updateForm("aadhaar", value)} autoComplete="off" />
            <Field label="PAN number" value={form.panNumber} onChange={(value) => updateForm("panNumber", value)} autoComplete="off" />
          </div>

          {!isEditor ? (
            <div className="conditional-panel">
              <h3>Equipment</h3>
              <div className="creator-form-grid">
                <Field label="Which camera do you have?" value={form.cameraModel} onChange={(value) => updateForm("cameraModel", value)} />
                <Field label="Lens" value={form.lens} onChange={(value) => updateForm("lens", value)} />
                <Field label="Gimbal" value={form.gimbal} onChange={(value) => updateForm("gimbal", value)} />
                <SelectField label="Drone" value={form.drone} onChange={(value) => updateForm("drone", value as "yes" | "no")}>
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </SelectField>
                <Field label="Lights" value={form.lights} onChange={(value) => updateForm("lights", value)} />
                <Field label="Microphone" value={form.microphone} onChange={(value) => updateForm("microphone", value)} />
                <Field label="Other equipment" value={form.otherEquipment} onChange={(value) => updateForm("otherEquipment", value)} required={false} />
              </div>
            </div>
          ) : (
            <div className="conditional-panel">
              <h3>Editing Apps</h3>
              <div className="software-grid">
                {[
                  ["premierePro", "Premiere Pro"],
                  ["capCut", "CapCut"],
                  ["inShot", "InShot"],
                  ["davinciResolve", "DaVinci Resolve"]
                ].map(([key, label]) => (
                  <label className="software-check" key={key}>
                    <input
                      type="checkbox"
                      checked={Boolean(form[key as keyof ProfileForm])}
                      onChange={(event) =>
                        updateForm(key as keyof ProfileForm, event.target.checked as never)
                      }
                    />
                    <span>{label}</span>
                  </label>
                ))}
                <Field label="Other app name" value={form.otherAppName} onChange={(value) => updateForm("otherAppName", value)} required={false} />
              </div>
            </div>
          )}

          <button className="gold-auth-button" type="submit" disabled={loading}>
            {loading ? "Saving to Supabase..." : "Submit profile"}
          </button>
          {message ? <p className="auth-note">{message}</p> : null}
        </form>
      ) : (
        <div className="kyc-panel">
          <span className="status-pill">Status: {profile.status}</span>
          <h2>Aadhaar Verification Placeholder</h2>
          <p>
            Stored Aadhaar: <strong>{profile.maskedAadhaar}</strong>
          </p>
          <p>
            KYC reference: <strong>{profile.kycReferenceId}</strong>
          </p>
          <div className="success-banner">Your profile is pending admin approval.</div>
          <button className="gold-auth-button" type="button" onClick={() => router.push("/creator/pending-approval")}>
            View pending status
          </button>
        </div>
      )}
    </AuthShell>
  );
}

function LoginFlow() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"password" | "otp">("password");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitPassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setLoading(false);
      setMessage("Supabase Auth is not configured.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setLoading(false);
      setMessage(error.message);
      return;
    }

    const response = await fetch("/api/creator/send-email-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    const data = (await response.json()) as { error?: string };

    setLoading(false);
    if (!response.ok) {
      setMessage(data.error ?? "Could not send OTP.");
      return;
    }

    setStep("otp");
    setMessage("OTP sent to your email.");
  }

  async function verifyOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/creator/verify-email-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp })
    });
    const data = (await response.json()) as { error?: string };

    if (!response.ok) {
      setLoading(false);
      setMessage(data.error ?? "Invalid OTP.");
      return;
    }

    const profileResponse = await authedFetch("/api/creator/profile");
    const profileData = (await profileResponse.json()) as { profile?: CreatorProfile; error?: string };
    setLoading(false);

    if (!profileResponse.ok || !profileData.profile) {
      router.push("/creator/complete-profile");
      return;
    }

    router.push(canOpenCreatorDashboard(profileData.profile) ? "/creator/dashboard" : "/creator/pending-approval");
  }

  return (
    <AuthShell mode="login">
      <div className="auth-login-panel">
        <h2>Creator Login</h2>
        {!isSupabaseConfigured() ? <ConfigNotice /> : null}
        {step === "password" ? (
          <form className="creator-profile-form compact" onSubmit={submitPassword}>
            <Field label="Email" value={email} onChange={setEmail} type="email" autoComplete="email" />
            <Field label="Password" value={password} onChange={setPassword} type="password" autoComplete="current-password" />
            <button className="gold-auth-button" type="submit" disabled={loading}>
              {loading ? "Checking..." : "Continue"}
            </button>
          </form>
        ) : (
          <form className="creator-profile-form compact" onSubmit={verifyOtp}>
            <Field label="Email OTP" value={otp} onChange={setOtp} autoComplete="one-time-code" />
            <button className="gold-auth-button" type="submit" disabled={loading}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        )}
        {message ? <p className="auth-note">{message}</p> : null}
      </div>
    </AuthShell>
  );
}

function PendingApprovalFlow() {
  const [profile, setProfile] = useState<CreatorProfile | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const response = await authedFetch("/api/creator/profile");
      const data = (await response.json()) as { profile?: CreatorProfile; error?: string };

      if (!response.ok) {
        setMessage(data.error ?? "Could not load creator profile.");
        return;
      }

      setProfile(data.profile ?? null);
    }

    loadProfile();
  }, []);

  return (
    <AuthShell mode="pending">
      <div className="dashboard-gate">
        <span className="status-pill">Admin status: {profile?.adminStatus ?? "pending"}</span>
        <h2>Your profile is pending admin approval.</h2>
        <p>
          Sapehive has received your profile and KYC details. Once admin approves
          it, your creator dashboard and live profile will unlock.
        </p>
        <div className="approval-checklist">
          <span>Email verified: {profile?.emailVerified ? "true" : "false"}</span>
          <span>Aadhaar review: manual/admin</span>
          <span>Status: {profile?.status ?? "pending_kyc"}</span>
          <span>Admin: {profile?.adminStatus ?? "pending"}</span>
        </div>
        {message ? <p className="auth-note">{message}</p> : null}
      </div>
    </AuthShell>
  );
}

function DashboardFlow() {
  const router = useRouter();
  const [profile, setProfile] = useState<CreatorProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      const response = await authedFetch("/api/creator/profile");
      const data = (await response.json()) as { profile?: CreatorProfile };
      const nextProfile = response.ok ? data.profile ?? null : null;
      setProfile(nextProfile);
      setLoading(false);

      if (!canOpenCreatorDashboard(nextProfile)) {
        router.push("/creator/pending-approval");
      }
    }

    loadProfile();
  }, [router]);

  return (
    <AuthShell mode="dashboard">
      <div className="dashboard-gate">
        {loading ? (
          <p className="auth-note">Checking creator approval...</p>
        ) : canOpenCreatorDashboard(profile) ? (
          <>
            <span className="status-pill gold">Live Creator</span>
            <h2>Creator Dashboard</h2>
            <p>Your creator profile is live on Sapehive.</p>
          </>
        ) : (
          <>
            <span className="status-pill">Access blocked</span>
            <h2>Dashboard locked</h2>
            <p>Only approved creators can access the dashboard.</p>
          </>
        )}
      </div>
    </AuthShell>
  );
}

function AdminFlow() {
  const [creators, setCreators] = useState<CreatorProfile[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [message, setMessage] = useState("");

  async function refresh() {
    const response = await fetch("/api/admin/creators");
    const data = (await response.json()) as { creators?: CreatorProfile[]; error?: string };

    if (!response.ok) {
      setMessage(data.error ?? "Could not load pending creators.");
      return;
    }

    setCreators(data.creators ?? []);
  }

  useEffect(() => {
    refresh();
  }, []);

  const selected = creators.find((creator) => creator.id === selectedId) ?? creators[0] ?? null;

  async function reviewCreator(action: "approve" | "reject") {
    if (!selected) return;

    const response = await fetch("/api/admin/creators", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: selected.id, action })
    });
    const data = (await response.json()) as { error?: string };

    if (!response.ok) {
      setMessage(data.error ?? "Could not update creator.");
      return;
    }

    setMessage(action === "approve" ? "Creator approved and profile is live." : "Creator rejected.");
    await refresh();
  }

  return (
    <AuthShell mode="admin">
      <div className="admin-review-grid">
        <div className="admin-list">
          <h2>Pending Creators</h2>
          {creators.length ? (
            creators.map((creator) => (
              <button
                type="button"
                key={creator.id}
                className={creator.id === selected?.id ? "admin-row admin-row-active" : "admin-row"}
                onClick={() => setSelectedId(creator.id)}
              >
                <strong>{creator.fullName}</strong>
                <span>{creator.profession}</span>
              </button>
            ))
          ) : (
            <p className="auth-note">No creators are pending admin approval.</p>
          )}
          {message ? <p className="auth-note">{message}</p> : null}
        </div>

        <div className="admin-detail">
          {selected ? (
            <>
              <span className="status-pill">{selected.status}</span>
              <h2>{selected.fullName}</h2>
              <div className="detail-grid">
                <span>Email</span>
                <strong>{selected.email}</strong>
                <span>Phone</span>
                <strong>{selected.phone}</strong>
                <span>Profession</span>
                <strong>{selected.profession}</strong>
                <span>Address</span>
                <strong>{selected.address}</strong>
                <span>State</span>
                <strong>{selected.state}</strong>
                <span>Pincode</span>
                <strong>{selected.pincode}</strong>
                <span>Aadhaar</span>
                <strong>{selected.maskedAadhaar}</strong>
                <span>PAN</span>
                <strong>{selected.panNumber}</strong>
                <span>KYC Reference</span>
                <strong>{selected.kycReferenceId}</strong>
                <span>Equipment</span>
                <strong>{selected.equipment ? JSON.stringify(selected.equipment) : "Not applicable"}</strong>
                <span>Editing Apps</span>
                <strong>{selected.editingSoftware ? JSON.stringify(selected.editingSoftware) : "Not applicable"}</strong>
              </div>
              <div className="admin-actions">
                <button className="gold-auth-button" type="button" onClick={() => reviewCreator("approve")}>
                  Approve creator
                </button>
                <button className="secondary-auth-button" type="button" onClick={() => reviewCreator("reject")}>
                  Reject
                </button>
              </div>
            </>
          ) : (
            <p className="auth-note">Select a creator to review.</p>
          )}
        </div>
      </div>
    </AuthShell>
  );
}

export function CreatorAuthFlow({ mode }: { mode: FlowMode }) {
  if (mode === "signup") return <SignupFlow />;
  if (mode === "profile") return <CompleteProfileFlow />;
  if (mode === "login") return <LoginFlow />;
  if (mode === "pending") return <PendingApprovalFlow />;
  if (mode === "dashboard") return <DashboardFlow />;
  return <AdminFlow />;
}
