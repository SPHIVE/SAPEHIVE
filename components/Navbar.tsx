"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { AuthModal, type AuthMode, type AuthRole } from "./AuthModal";
import { Icon } from "./Icon";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/creator/signup", label: "Creators" },
  { href: "/clients#client-login", label: "Clients" },
  { href: "/contact", label: "Contact Us" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authModal, setAuthModal] = useState<null | { role: AuthRole; mode: AuthMode }>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openAuthModal(role: AuthRole, mode: AuthMode = "login") {
    setOpen(false);
    setAuthModal({ role, mode });
  }

  return (
    <header className={scrolled ? "site-header site-header-scrolled" : "site-header"}>
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-logo-mark">
            <img
              src="/images/sapehive-navbar-logo-navy.png"
              alt="Sapehive logo"
            />
          </span>
          <span className="brand-text">
            <strong>Sapehive</strong>
            <small>Client Meets With Creator</small>
          </span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "x" : "menu"} />
        </button>
        <div className={open ? "nav-links nav-links-open" : "nav-links"}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="/creator/signup" onClick={() => setOpen(false)}>
          Join Sapehive
        </a>
      </nav>
      <AnimatePresence>
        {authModal ? (
          <AuthModal
            role={authModal.role}
            initialMode={authModal.mode}
            onClose={() => setAuthModal(null)}
          />
        ) : null}
      </AnimatePresence>
    </header>
  );
}
