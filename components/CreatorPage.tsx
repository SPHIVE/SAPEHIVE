"use client";

import { FormCard } from "./FormFields";
import { Icon } from "./Icon";

const creatorTypes = ["Photographer", "Videographer", "Cameraman", "Video Editor"];

const signupFields = [
  { label: "Full Name", autoComplete: "name" },
  { label: "Email", type: "email", autoComplete: "email" },
  { label: "Phone", type: "tel", autoComplete: "tel" },
  { label: "City" },
  { label: "State" },
  { label: "Category", options: creatorTypes },
  { label: "Experience", options: ["0-1 years", "2-4 years", "5+ years"] },
  { label: "Instagram", type: "url" },
  { label: "Website", type: "url" },
  { label: "Password", type: "password", autoComplete: "new-password" }
];

const loginFields = [
  { label: "Email / Phone", autoComplete: "username" },
  { label: "Password", type: "password", autoComplete: "current-password" }
];

export function CreatorPage() {
  return (
    <section className="page-shell creator-page">
      <div className="container">
        <div className="page-hero">
          <p className="eyebrow">For creative professionals</p>
          <h1>Join Sapehive as a Creator</h1>
          <p>
            Build a professional profile, show your work, and get discovered by
            clients looking for trusted creative talent.
          </p>
          <div className="pill-row">
            {creatorTypes.map((type) => (
              <span className="pill" key={type}>
                {type}
              </span>
            ))}
          </div>
        </div>

        <div className="forms-layout">
          <FormCard title="Creator Signup" fields={signupFields} cta="Create Creator Profile" />
          <FormCard
            id="creator-login"
            title="Creator Login"
            fields={loginFields}
            cta="Login as Creator"
          />
        </div>

        <DashboardPreview
          title="Creator Dashboard"
          items={[
            ["Profile", "Creator identity, city, category and verification readiness."],
            ["Bookings", "Future booking requests will appear here after backend setup."],
            ["Messages", "Prepared for direct client conversations."],
            ["Notifications", "A clear surface for updates, approvals and alerts."],
            ["Settings", "Account controls and profile preferences for later integration."]
          ]}
        />
      </div>
    </section>
  );
}

function DashboardPreview({
  title,
  items
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <section className="dashboard-preview">
      <div className="dashboard-top">
        <div>
          <p className="eyebrow">Post-login preview</p>
          <h2>{title}</h2>
        </div>
        <button className="button button-light" type="button">
          <Icon name="edit" />
          Edit Profile
        </button>
      </div>
      <div className="dashboard-grid">
        {items.map(([label, text], index) => (
          <article className="dashboard-card" key={label}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{label}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
