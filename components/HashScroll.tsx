"use client";

import { useEffect } from "react";

export function HashScroll() {
  useEffect(() => {
    if (!window.location.hash) {
      return;
    }

    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);

    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ block: "start", behavior: "smooth" });
      }, 80);
    }
  }, []);

  return null;
}
