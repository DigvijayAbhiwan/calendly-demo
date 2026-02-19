"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useContractors } from "@/lib/useContractors";
import CalendlyInline from "@/components/CalendlyInline";

type Status = "loading" | "ready" | "error";

export default function BookPage() {
  const params = useParams();
  const { getContractor, hydrated } = useContractors();
  const contractor = hydrated ? getContractor(params.id as string) : undefined;

  const [status, setStatus] = useState<Status>("loading");
  const handleReady = useCallback(() => setStatus("ready"), []);
  const handleError = useCallback(() => setStatus("error"), []);

  if (!hydrated) {
    return (
      <main
        className="min-h-[calc(100vh-56px)] flex items-center justify-center"
        style={{ background: "var(--sand)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-5 h-5 rounded-full border-2"
            style={{
              borderColor: "var(--border)",
              borderTopColor: "var(--clay)",
              animation: "spin 0.7s linear infinite",
            }}
          />
          <span className="text-sm" style={{ color: "var(--ink-muted)" }}>
            Loading…
          </span>
        </div>
      </main>
    );
  }

  if (!contractor) {
    return (
      <main
        className="min-h-[calc(100vh-56px)] flex items-center justify-center"
        style={{ background: "var(--sand)" }}
      >
        <div className="text-center">
          <p className="text-4xl mb-4">404</p>
          <p className="mb-4" style={{ color: "var(--ink-muted)" }}>
            Contractor not found.
          </p>
          <Link href="/contractors" className="text-sm underline">
            Back to contractors
          </Link>
        </div>
      </main>
    );
  }

  const isPlaceholder = contractor.calendlyUrl.includes("REPLACE");

  return (
    <main
      className="min-h-[calc(100vh-56px)] flex flex-col lg:flex-row"
      style={{ background: "var(--cream)" }}
    >
      {/* ── Sidebar ── */}
      <aside
        className="w-full lg:w-72 xl:w-80 flex-shrink-0 flex flex-col gap-4 p-6"
        style={{ background: "white", borderRight: "1px solid var(--border)" }}
      >
        <Link
          href={`/contractors/${contractor.id}`}
          className="inline-flex items-center gap-1 text-xs hover:underline"
          style={{ color: "var(--ink-muted)" }}
        >
          ← Back to profile
        </Link>

        {/* Contractor card */}
        <div
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--border)" }}
        >
          <div
            className="h-1.5"
            style={{ background: contractor.avatarColor }}
          />
          <div className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ background: contractor.avatarColor }}
              >
                {contractor.avatarInitials}
              </div>
              <div>
                <p className="font-semibold text-sm">{contractor.name}</p>
                <p className="text-xs" style={{ color: "var(--clay)" }}>
                  {contractor.specialty}
                </p>
              </div>
            </div>
            <div
              className="flex flex-col gap-1.5 text-xs"
              style={{ color: "var(--ink-muted)" }}
            >
              <span>📍 {contractor.location}</span>
              <span>
                ★ {contractor.rating} ·{" "}
                {contractor.reviews > 0
                  ? `${contractor.reviews} reviews`
                  : "New"}
              </span>
            </div>
          </div>
        </div>

        {/* Meeting details */}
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
            Meeting Details
          </p>
          {[
            ["Type", "Free site visit / consultation"],
            ["Duration", "30 minutes"],
            ["Format", "In-person or video call"],
            ["Cost", "Free, no commitment"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between py-1.5 text-xs"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span style={{ color: "var(--ink-muted)" }}>{label}</span>
              <span className="font-medium text-right max-w-[60%]">
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Calendar status */}
        <div className="text-xs" style={{ color: "var(--ink-muted)" }}>
          {status === "loading" && !isPlaceholder && (
            <span>⏳ Loading calendar…</span>
          )}
          {status === "ready" && (
            <span style={{ color: "var(--success)" }}>
              ✓ Calendar ready — pick a time
            </span>
          )}
          {status === "error" && (
            <span style={{ color: "#E53E3E" }}>⚠ Could not load calendar</span>
          )}
        </div>
      </aside>

      {/* ── Main calendar area ── */}
      <section className="flex-1 flex flex-col">
        <div
          className="px-6 py-5"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <h1 className="font-serif text-2xl">Schedule a site visit</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--ink-muted)" }}>
            With {contractor.name} · No Calendly account needed to book
          </p>
        </div>

        <div className="flex-1 p-6">
          <div
            className="w-full rounded-2xl overflow-hidden relative"
            style={{ border: "1px solid var(--border)", background: "white" }}
          >
            {isPlaceholder ? (
              <div
                className="flex flex-col items-center justify-center gap-4 p-8 text-center"
                style={{ minHeight: 500 }}
              >
                <div className="text-4xl">🔧</div>
                <h2 className="font-serif text-xl">
                  Calendly URL not configured
                </h2>
                <p
                  className="text-sm max-w-sm leading-relaxed"
                  style={{ color: "var(--ink-muted)" }}
                >
                  This is a seed contractor. Replace the{" "}
                  <code
                    className="px-1.5 py-0.5 rounded text-xs"
                    style={{ background: "var(--sand)" }}
                  >
                    calendlyUrl
                  </code>{" "}
                  in{" "}
                  <code
                    className="px-1.5 py-0.5 rounded text-xs"
                    style={{ background: "var(--sand)" }}
                  >
                    src/lib/contractors.ts
                  </code>{" "}
                  with a real Calendly event URL.
                </p>
                <p
                  className="text-xs font-mono px-4 py-2 rounded-lg"
                  style={{
                    background: "var(--sand)",
                    color: "var(--ink-muted)",
                  }}
                >
                  https://calendly.com/your-username/event-slug
                </p>
              </div>
            ) : (
              <>
                {status === "loading" && (
                  <div
                    className="flex items-center justify-center gap-3"
                    style={{ height: 200 }}
                  >
                    <div
                      className="w-5 h-5 rounded-full border-2"
                      style={{
                        borderColor: "var(--border)",
                        borderTopColor: "var(--clay)",
                        animation: "spin 0.7s linear infinite",
                      }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      Loading calendar…
                    </span>
                  </div>
                )}

                {status === "error" && (
                  <div
                    className="flex flex-col items-center justify-center gap-3 p-8 text-center"
                    style={{ minHeight: 500 }}
                  >
                    <div className="text-4xl">⚠️</div>
                    <h3
                      className="font-serif text-xl"
                      style={{ color: "#C53030" }}
                    >
                      Could not load the calendar
                    </h3>
                    <p
                      className="text-sm max-w-sm leading-relaxed"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      The Calendly event may be inactive or the URL may be
                      incorrect. Please try again later or contact the
                      contractor directly.
                    </p>
                  </div>
                )}

                <div
                  style={{
                    display: status === "error" ? "none" : "block",
                    height: "100%",
                  }}
                >
                  <CalendlyInline
                    schedulingUrl={contractor.calendlyUrl}
                    onReady={handleReady}
                    onError={handleError}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
