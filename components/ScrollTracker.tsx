
"use client";

import { useEffect } from "react";

export default function ScrollTracker() {
  useEffect(() => {
    let ticking = false;

    const updateHash = () => {
      const sections = ["work", "services", "contact"];

      // Clear hash when user returns to the top.
      if (window.scrollY < 150) {
        if (window.location.hash) {
          window.history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
          );
        }
        return;
      }

      // Find the section currently near the top.
      let activeSection = "";

      for (const id of sections) {
        const element = document.getElementById(id);

        if (element && element.getBoundingClientRect().top <= 180) {
          activeSection = id;
        }
      }

      if (activeSection) {
        const hash = `#${activeSection}`;

        if (window.location.hash !== hash) {
          window.history.replaceState(
            null,
            "",
            window.location.pathname +
              window.location.search +
              hash
          );
        }
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateHash();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
}
