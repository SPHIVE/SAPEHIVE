"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

export type AuthRole = "creator" | "client";
export type AuthMode = "login" | "signup";

type AuthModalProps = {
  role: AuthRole;
  initialMode: AuthMode;
  onClose: () => void;
};

const roleCopy = {
  creator: {
    eyebrow: "Camera + Hive access",
    heading: "Join Sapehive as Creator",
    subtitle: "Grow your creative career with India's premium creator platform.",
    icon: "camera" as const
  },
  client: {
    eyebrow: "Trusted hiring access",
    heading: "Find Trusted Creators",
    subtitle: "Hire photographers, videographers, cameramen and editors in minutes.",
    icon: "briefcase" as const
  }
};

export function AuthModal({ role, initialMode, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const isSignup = mode === "signup";
  const copy = roleCopy[role];

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, role]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Connect authentication, Google OAuth, OTP, and database APIs here.
  }

  return (
    <motion.div
      className="modal-backdrop"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onMouseDown={onClose}
    >
      <motion.section
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" aria-label="Close modal" onClick={onClose}>
          <Icon name="x" />
        </button>

        <header className="auth-header">
          <div className={`auth-hero-icon auth-hero-icon-${role}`} aria-hidden="true">
            <Icon name={copy.icon} />
            <span />
          </div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="auth-modal-title">{copy.heading}</h2>
          <p>{copy.subtitle}</p>
        </header>

        <div className="auth-tabs" role="tablist" aria-label={`${role} auth tabs`}>
          <span className={mode === "login" ? "tab-indicator tab-left" : "tab-indicator tab-right"} />
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            className={mode === "login" ? "auth-tab auth-tab-active" : "auth-tab"}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            className={mode === "signup" ? "auth-tab auth-tab-active" : "auth-tab"}
            onClick={() => setMode("signup")}
          >
            Signup
          </button>
        </div>

        <form className="premium-auth-form" onSubmit={handleSubmit}>
          <button className="google-button" type="button">
            <span>G</span>
            Continue with Google
          </button>

          <div className="divider"><span>OR</span></div>

          <AnimatePresence mode="wait">
            <motion.div
              className="auth-fields"
              key={`${role}-${mode}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {isSignup ? <FloatingField icon="user" label="Name" name="name" autoComplete="name" /> : null}
              <FloatingField icon="mail" label="Email" name="email" type="email" autoComplete="email" />
              <FloatingField icon="phone" label="Phone" name="phone" type="tel" autoComplete="tel" />
              {isSignup && role === "creator" ? (
                <label className="floating-field floating-select">
                  <Icon name="camera" />
                  <select name="category" defaultValue="" required>
                    <option value="" disabled>Category</option>
                    <option>Photographer</option>
                    <option>Videographer</option>
                    <option>Cameraman</option>
                    <option>Video Editor</option>
                  </select>
                  <span>Category</span>
                </label>
              ) : null}
              {isSignup ? (
                <>
                  <FloatingField icon="map" label="City" name="city" />
                  <FloatingField icon="map" label="State" name="state" />
                </>
              ) : null}
              <label className="floating-field password-field">
                <Icon name="shield" />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder=" "
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  required
                />
                <span>Password</span>
                <button type="button" onClick={() => setShowPassword((value) => !value)}>
                  {showPassword ? "Hide" : "Show"}
                </button>
              </label>
              {isSignup ? (
                <label className="floating-field password-field">
                  <Icon name="shield" />
                  <input
                    name="confirm-password"
                    type={showPassword ? "text" : "password"}
                    placeholder=" "
                    autoComplete="new-password"
                    required
                  />
                  <span>Confirm Password</span>
                </label>
              ) : null}
            </motion.div>
          </AnimatePresence>

          <div className="auth-row">
            <label className="terms-check">
              <input type="checkbox" required={isSignup} />
              <span>{isSignup ? "I agree to Sapehive terms" : "Keep me signed in"}</span>
            </label>
            <a href="/login">Forgot Password</a>
          </div>

          <button className="button button-primary auth-submit" type="submit">
            {isSignup ? "Create Account" : "Login"}
          </button>
        </form>
      </motion.section>
    </motion.div>
  );
}

function FloatingField({
  icon,
  label,
  name,
  type = "text",
  autoComplete
}: {
  icon: "user" | "mail" | "phone" | "map";
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="floating-field">
      <Icon name={icon} />
      <input name={name} type={type} placeholder=" " autoComplete={autoComplete} required />
      <span>{label}</span>
    </label>
  );
}
