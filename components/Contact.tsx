"use client";

import { Icon } from "./Icon";

export function Contact() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Connect this contact form to backend APIs or CRM routing when available.
  }

  return (
    <section className="page-shell contact-page">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Contact Us</p>
          <h1>Let's Build Sapehive Together</h1>
          <p>
            Reach out for partnerships, creator onboarding, client support, or
            early product feedback.
          </p>
          <div className="contact-list">
            <a href="https://wa.me/910000000000" target="_blank" rel="noreferrer">
              <Icon name="phone" />
              WhatsApp Contact
            </a>
            <a href="mailto:hello@sapehive.com">
              <Icon name="mail" />
              hello@sapehive.com
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <Icon name="camera" />
              Instagram
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <Icon name="briefcase" />
              LinkedIn
            </a>
          </div>
          <div className="contact-map glass" aria-label="Google map placeholder">
            {/* Connect embedded Google Maps here when the business location is finalized. */}
            <div className="map-river" />
            <span className="map-pin contact-pin" />
            <strong>Sapehive India</strong>
            <small>Map preview placeholder</small>
          </div>
        </div>
        <form className="form-card glass" onSubmit={handleSubmit}>
          <h2>Send a Message</h2>
          <label>
            <span>Name</span>
            <input name="name" placeholder="Name" autoComplete="name" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" placeholder="Email" autoComplete="email" required />
          </label>
          <label>
            <span>Phone</span>
            <input name="phone" type="tel" placeholder="Phone" autoComplete="tel" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" placeholder="Message" rows={5} required />
          </label>
          <button className="button button-primary" type="submit">
            <Icon name="mail" />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
