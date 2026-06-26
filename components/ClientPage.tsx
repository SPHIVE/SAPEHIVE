"use client";

import { FormCard } from "./FormFields";
import { Icon } from "./Icon";

const requirementTypes = ["Photography", "Videography", "Cameraman", "Video Editing"];

const signupFields = [
  { label: "Name", autoComplete: "name" },
  { label: "Phone", type: "tel", autoComplete: "tel" },
  { label: "Email", type: "email", autoComplete: "email" },
  { label: "City" },
  { label: "Requirement", options: requirementTypes },
  { label: "Budget", options: ["Under Rs. 10,000", "Rs. 10,000 - Rs. 50,000", "Rs. 50,000+"] },
  { label: "Event Date", type: "date" },
  { label: "Password", type: "password", autoComplete: "new-password" }
];

const loginFields = [
  { label: "Email / Phone", autoComplete: "username" },
  { label: "Password", type: "password", autoComplete: "current-password" }
];

export function ClientPage() {
  return (
    <section className="page-shell client-page">
      <div className="container">
        <div className="page-hero">
          <p className="eyebrow">For clients</p>
          <h1>Hire Trusted Creators</h1>
          <p>
            Discover photographers, videographers, cameramen, and video editors
            based on your location, need, event date, and budget.
          </p>
        </div>

        <div className="forms-layout">
          <FormCard title="Client Signup" fields={signupFields} cta="Register as Client" />
          <FormCard
            id="client-login"
            title="Client Login"
            fields={loginFields}
            cta="Login as Client"
          />
        </div>

        <section className="dashboard-preview">
          <div className="dashboard-top">
            <div>
              <p className="eyebrow">Post-login preview</p>
              <h2>Client Dashboard</h2>
            </div>
            <button className="button button-light" type="button">
              <Icon name="phone" />
              Contact Creator
            </button>
          </div>
          <div className="dashboard-grid">
            {[
              ["Search Creators", "Filter by category, city, budget, and availability."],
              ["Booking Requests", "Track project interest and shortlisted creators."],
              ["Messages", "Prepared for direct creator conversations."],
              ["Saved Creators", "Keep profiles you want to revisit."],
              ["Profile", "Manage client identity and project preferences."]
            ].map(([label, text], index) => (
              <article className="dashboard-card" key={label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{label}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
