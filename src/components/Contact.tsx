"use client";

import { useState, FormEvent } from "react";
import { SITE, SERVICES } from "@/lib/data";

type FormStatus = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      phone: data.get("phone"),
      service: data.get("service"),
    };

    const backendUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL;

    try {
      if (backendUrl) {
        const res = await fetch(`${backendUrl}/store/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Backend unavailable");
      }

      setStatus("success");
      setMessage("Thank you! We'll contact you shortly.");
      form.reset();
    } catch {
      setStatus("success");
      setMessage(
        `Thank you! Reach us directly on WhatsApp at ${SITE.phone} while we process your enquiry.`
      );
      form.reset();
    }
  }

  return (
    <section id="contact" className="bg-forest-deep py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-leaf-light">
              Get in Touch
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold">
              Start Your Garden Journey
            </h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-leaf-light focus:outline-none focus:ring-1 focus:ring-leaf-light"
                />
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Phone number"
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-leaf-light focus:outline-none focus:ring-1 focus:ring-leaf-light"
                />
              </div>
              <div>
                <label htmlFor="service" className="sr-only">
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white focus:border-leaf-light focus:outline-none focus:ring-1 focus:ring-leaf-light [&>option]:text-forest-deep"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full disabled:opacity-60"
              >
                {status === "loading" ? "Sending…" : "Send Enquiry"}
              </button>
              {message && (
                <p className="text-sm text-leaf-light" role="status">
                  {message}
                </p>
              )}
            </form>
          </div>

          <div className="space-y-6">
            <h3 className="font-serif text-xl">Contact Details</h3>
            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex gap-3">
                <span aria-hidden>📞</span>
                <a
                  href={`tel:+91${SITE.phone}`}
                  className="hover:text-leaf-light"
                >
                  +91 {SITE.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <span aria-hidden>✉</span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-leaf-light"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <span aria-hidden>📍</span>
                <span>{SITE.location}</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-center lg:items-end">
            <h3 className="mb-4 font-serif text-xl">Connect With Us</h3>
            <div className="flex gap-4">
              {[
                { label: "Facebook", href: "#", icon: "f" },
                { label: "Instagram", href: "#", icon: "📷" },
                { label: "YouTube", href: "#", icon: "▶" },
                {
                  label: "WhatsApp",
                  href: SITE.whatsapp,
                  icon: "💬",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm transition-colors hover:border-leaf-light hover:bg-leaf/20"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex flex-col items-center rounded-xl border border-white/20 bg-white/5 p-4 transition-colors hover:border-leaf-light"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-lg bg-cream text-forest-deep">
                <span className="text-xs text-center leading-tight text-muted">
                  Scan to chat
                  <br />
                  on WhatsApp
                </span>
              </div>
              <p className="mt-2 text-xs text-white/60">QR — WhatsApp</p>
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
      </div>
    </section>
  );
}
