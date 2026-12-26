
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from "lucide-react";
import { contact } from "@/data/contact";
import Reveal from "@/components/Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`;

  const links = [
    {
      label: "Email",
      href: gmailUrl,
    },
    {
      label: "LinkedIn",
      href: contact.linkedin,
    },
    {
      label: "GitHub",
      href: contact.github,
    },
    ...(contact.whatsapp
      ? [
          {
            label: "WhatsApp",
            href: `https://wa.me/${contact.whatsapp}`,
          },
        ]
      : []),
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch (error) {
      console.error("Failed to copy email:", error);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <Reveal>
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Contact
        </p>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">

          {/* Left column */}
          <div>
            <h2 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Let&apos;s build something great together.
            </h2>

            <p className="mt-5 max-w-md leading-7 text-muted-foreground">
              Have a website, web application, or AI-powered idea in
              mind? I&apos;d love to hear about your project and
              explore how I can help.
            </p>

            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-85"
            >
              <Mail className="size-4" />
              Get in touch
              <ArrowUpRight className="size-4" />
            </a>

            {/* Copy email */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="break-all text-sm text-muted-foreground">
                {contact.email}
              </span>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs transition-colors hover:bg-muted"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="size-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col justify-end">
            <p className="mb-4 text-sm text-muted-foreground">
              Find me online
            </p>

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-t border-border py-4 transition-colors hover:text-muted-foreground"
              >
                <span className="text-lg font-medium">
                  {link.label}
                </span>

                <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            ))}
          </div>

        </div>
        </Reveal>
      </div>
    </section>
  );
}
