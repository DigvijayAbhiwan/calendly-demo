"use client";

import { useState } from "react";
import Link from "next/link";
import { useContractors } from "@/lib/useContractors";
import { Contractor } from "@/lib/contractors";

type UrlState = "empty" | "invalid_domain" | "profile_only" | "valid";

function checkCalendlyUrl(url: string): UrlState {
  if (!url) return "empty";
  try {
    const u = new URL(url);
    if (u.hostname !== "calendly.com") return "invalid_domain";
    const segments = u.pathname.split("/").filter(Boolean);
    if (segments.length === 1) return "profile_only";
    return "valid";
  } catch {
    return "invalid_domain";
  }
}

function isValidCalendlyUrl(url: string): boolean {
  const s = checkCalendlyUrl(url);
  return s === "valid" || s === "profile_only";
}

export default function ContractorRegisterPage() {
  const { registerContractor } = useContractors();

  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");
  const [urlError, setUrlError] = useState("");
  const [saved, setSaved] = useState<Contractor | null>(null);

  const isValid = isValidCalendlyUrl(url) && name.trim().length > 0;

  function handleUrlChange(val: string) {
    setUrl(val);
    setUrlError(
      val && checkCalendlyUrl(val) === "invalid_domain"
        ? "Must be a calendly.com URL — e.g. https://calendly.com/your-name/event-slug"
        : "",
    );
  }

  function handleSubmit() {
    if (!isValid) return;
    const newContractor = registerContractor({
      name,
      specialty,
      location,
      calendlyUrl: url,
    });
    setSaved(newContractor);
  }

  if (saved) {
    return (
      <main
        className="min-h-[calc(100vh-56px)] flex items-center justify-center px-6"
        style={{ background: "var(--sand)" }}
      >
        <div className="w-full max-w-md text-center animate-fade-up">
          <div className="text-5xl mb-4">✓</div>
          <h1 className="font-serif text-3xl mb-3">You're live!</h1>
          <p className="text-sm mb-1" style={{ color: "var(--ink-muted)" }}>
            <strong>{saved.name}</strong> is now listed on BuildBridge.
            Homeowners can find your profile and book a meeting directly.
          </p>
          <p
            className="text-xs mb-8 px-4 py-2.5 rounded-lg font-mono break-all"
            style={{
              background: "var(--cream)",
              border: "1px solid var(--border)",
              color: "var(--ink-muted)",
            }}
          >
            {saved.calendlyUrl}
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href={`/contractors/${saved.id}`}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: "var(--clay)" }}
            >
              View My Profile
            </Link>
            <Link
              href="/contractors"
              className="px-6 py-3 rounded-xl text-sm font-semibold"
              style={{
                background: "var(--cream)",
                border: "1.5px solid var(--border)",
              }}
            >
              Browse All Contractors
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-[calc(100vh-56px)] flex items-start justify-center px-4 py-12"
      style={{ background: "var(--sand)" }}
    >
      <div className="w-full max-w-lg animate-fade-up">
        <div
          className="rounded-2xl overflow-hidden shadow-lg"
          style={{ border: "1px solid var(--border)" }}
        >
          <div className="px-8 py-7" style={{ background: "var(--ink)" }}>
            <h1 className="text-2xl font-serif text-white mb-1">
              Register as a contractor
            </h1>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
              Share your Calendly link and homeowners can book a free site visit
              directly from your profile — they don't need a Calendly account.
            </p>
          </div>

          <div
            className="px-8 py-7 flex flex-col gap-5"
            style={{ background: "white" }}
          >
            {/* How to find URL */}
            <div
              className="rounded-xl p-4"
              style={{
                background: "var(--sand)",
                border: "1px solid var(--border)",
              }}
            >
              <p
                className="text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: "var(--ink-muted)" }}
              >
                How to find your Calendly event URL
              </p>
              {[
                "Log in at calendly.com → click Event Types in the sidebar",
                'Click the share icon on a specific event (e.g. "30-min consultation") — not your profile page',
                "Click Copy Link — it should look like calendly.com/you/event-name",
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3 mb-2 last:mb-0">
                  <span
                    className="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "var(--clay)" }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-xs leading-relaxed">{step}</span>
                </div>
              ))}
            </div>

            {/* Calendly URL */}
            <div>
              <label
                className="block text-xs font-bold uppercase tracking-widest mb-1.5"
                style={{ color: "var(--ink-muted)" }}
              >
                Your Calendly Event URL *
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="https://calendly.com/your-name/site-visit"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                style={{
                  border: `1.5px solid ${
                    urlError
                      ? "#E53E3E"
                      : url && isValidCalendlyUrl(url)
                        ? "var(--success)"
                        : "var(--border)"
                  }`,
                  background: urlError ? "#FFF5F5" : "var(--cream)",
                  color: "var(--ink)",
                }}
              />
              {urlError && (
                <p className="mt-1 text-xs" style={{ color: "#E53E3E" }}>
                  {urlError}
                </p>
              )}
              {!urlError && checkCalendlyUrl(url) === "profile_only" && (
                <p className="mt-1 text-xs" style={{ color: "#B7791F" }}>
                  ⚠ This is your profile page. For best results use a specific
                  event URL — e.g.{" "}
                  <span className="font-mono">{url}/30min</span>. This will
                  still work.
                </p>
              )}
              {!urlError && checkCalendlyUrl(url) === "valid" && (
                <p className="mt-1 text-xs" style={{ color: "var(--success)" }}>
                  ✓ Valid Calendly event URL
                </p>
              )}
            </div>

            {/* Full Name */}
            <div>
              <label
                className="block text-xs font-bold uppercase tracking-widest mb-1.5"
                style={{ color: "var(--ink-muted)" }}
              >
                Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Reyes"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                style={{
                  border: "1.5px solid var(--border)",
                  background: "var(--cream)",
                  color: "var(--ink)",
                }}
              />
            </div>

            {/* Specialty */}
            <div>
              <label
                className="block text-xs font-bold uppercase tracking-widest mb-1.5"
                style={{ color: "var(--ink-muted)" }}
              >
                Specialty / Trade
              </label>
              <input
                type="text"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="e.g. Kitchen Remodeling, Roofing, HVAC"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                style={{
                  border: "1.5px solid var(--border)",
                  background: "var(--cream)",
                  color: "var(--ink)",
                }}
              />
            </div>

            {/* Location */}
            <div>
              <label
                className="block text-xs font-bold uppercase tracking-widest mb-1.5"
                style={{ color: "var(--ink-muted)" }}
              >
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Austin, TX"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                style={{
                  border: "1.5px solid var(--border)",
                  background: "var(--cream)",
                  color: "var(--ink)",
                }}
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!isValid}
              className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all"
              style={{
                background: isValid ? "var(--clay)" : "var(--border)",
                cursor: isValid ? "pointer" : "not-allowed",
              }}
            >
              Register & Go Live →
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
