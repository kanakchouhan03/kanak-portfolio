
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll-to-section";

const navLinks = [
  { label: "Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();

    setMenuOpen(false);
    scrollToSection(sectionId);
  };

  const handleHome = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();

    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  };

  return (
    <header className="relative z-50 border-b border-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          onClick={handleHome}
          className="text-lg font-semibold tracking-tight"
        >
          KANAK CHOUHAN
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks
            .filter((link) => link.id !== "contact")
            .map((link) => (
              <Link
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) =>
                  handleNavigation(event, link.id)
                }
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}

          <Button
            nativeButton={false}
            render={
              <Link
                href="#contact"
                onClick={(event) =>
                  handleNavigation(event, "contact")
                }
              />
            }
          >
            Contact
          </Button>
        </div>

        {/* Mobile toggle */}
        
        <button 
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        className="inline-flex items-center justify-center rounded-md p-2 transition-colors hover:bg-muted md:hidden"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        >
        {menuOpen ? (
            <X className="size-6" />
        ) : (
            <Menu className="size-6" />
        )}
        </button>

      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
            id="mobile-navigation"
            hidden={!menuOpen}
            className={`absolute left-0 right-0 top-full border-b border-border bg-background px-6 py-6 shadow-lg md:hidden ${
                menuOpen ? "" : "hidden"
            }`}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) =>
                  handleNavigation(event, link.id)
                }
                className="rounded-md px-3 py-4 text-lg font-medium transition-colors hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-4 border-t border-border pt-5">
              <p className="text-xs text-muted-foreground">
                Available for freelance projects
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
