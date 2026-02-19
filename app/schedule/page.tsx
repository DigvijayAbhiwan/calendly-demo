"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useCallback, Suspense } from "react";
import CalendlyInline from "@/components/CalendlyInline";

function isValidCalendlyUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.hostname !== "calendly.com") return false;
    return u.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return false;
  }
}

type Status = "idle" | "loading" | "ready" | "error";

function SchedulePageContent() {
  const params = useSearchParams();
  const router = useRouter();

  // Contractor info from URL params (set by contractor page)
  const paramUrl = params.get("cu") ?? "";
  const paramName = params.get("n") ?? "";
  const paramSpecialty = params.get("sp") ?? "";

  // Local state for manual URL entry
  const [manualUrl, setManualUrl] = useState("");
  const [activeUrl, setActiveUrl] = useState(paramUrl);
  const [status, setStatus] = useState<Status>(paramUrl ? "loading" : "idle");
  const [inputError, setInputError] = useState("");

  const contractorName = paramName || "Your Contractor";
  const contractorSpecialty = paramSpecialty || "General Contractor";

  // Called by CalendlyInline when the widget mounts
  const handleReady = useCallback(() => setStatus("ready"), []);
  const handleError = useCallback(() => setStatus("error"), []);

  function loadUrl() {
    const url = manualUrl.trim();
    if (!isValidCalendlyUrl(url)) {
      setInputError(
        "Enter a valid Calendly URL — e.g. calendly.com/name/event",
      );
      return;
    }
    setInputError("");
    setStatus("loading");
    setActiveUrl(url);
  }

  return (
    <main
      className="min-h-[calc(100vh-56px)] flex flex-col"
      style={{ background: "var(--cream)" }}
    >
      {/* Banner when arriving via contractor link */}
      {paramUrl && (
        <div
          className="flex items-center gap-2 px-6 py-2 text-xs"
          style={{
            background: "#FFFBEB",
            borderBottom: "1px solid #F6E05E",
            color: "#744210",
          }}
        >
          📎 You arrived via a contractor-shared link. Their calendar is ready
          below.
        </div>
      )}

      <div className="flex flex-col lg:flex-row flex-1">
        {/* ── Sidebar ── */}
        <aside
          className="w-full lg:w-72 xl:w-80 flex-shrink-0 flex flex-col gap-4 p-6"
          style={{
            background: "white",
            borderRight: "1px solid var(--border)",
          }}
        >
          {/* Project card */}
          <div
            className="rounded-xl p-4"
            style={{
              background: "var(--sand)",
              border: "1px solid var(--border)",
            }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: "var(--clay)" }}
            >
              Your Project
            </p>
            <h2 className="font-serif text-lg mb-1 leading-snug">
              Kitchen & Bathroom Renovation
            </h2>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              Full remodel of main kitchen and master bath — tiling, cabinetry,
              and fixtures.
            </p>
            <div
              className="mt-3 pt-3 flex flex-col gap-1.5"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {[
                ["Budget", "$38,000–$45,000"],
                ["Location", "Austin, TX"],
                ["Timeline", "8–12 weeks"],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-xs">
                  <span style={{ color: "var(--ink-muted)" }}>{label}</span>
                  <span className="font-medium">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contractor card */}
          <div
            className="rounded-xl p-4 text-white"
            style={{ background: "var(--ink)" }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Meeting With
            </p>
            <p className="font-serif text-base">{contractorName}</p>
            <p
              className="text-xs mt-0.5"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              {contractorSpecialty}
            </p>
            <p className="text-xs mt-2" style={{ color: "#F6C90E" }}>
              ★★★★★{" "}
              <span style={{ color: "rgba(255,255,255,0.4)", marginLeft: 4 }}>
                4.9 · 47 reviews
              </span>
            </p>
          </div>

          {/* Manual URL loader */}
          <div
            className="rounded-xl p-4"
            style={{ border: "1.5px dashed var(--border)" }}
          >
            <label
              className="block text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: "var(--ink-muted)" }}
            >
              {paramUrl ? "Load a different URL" : "Contractor's Calendly URL"}
            </label>
            <input
              type="url"
              value={manualUrl}
              onChange={(e) => {
                setManualUrl(e.target.value);
                setInputError("");
              }}
              placeholder="https://calendly.com/..."
              className="w-full px-3 py-2 rounded-lg text-xs outline-none mb-2"
              style={{
                border: "1.5px solid var(--border)",
                background: "var(--cream)",
                color: "var(--ink)",
              }}
              onKeyDown={(e) => e.key === "Enter" && loadUrl()}
            />
            {inputError && (
              <p className="text-xs mb-2" style={{ color: "#E53E3E" }}>
                {inputError}
              </p>
            )}
            <button
              onClick={loadUrl}
              className="w-full py-2 rounded-lg text-xs font-semibold text-white transition-all"
              style={{ background: "var(--clay)" }}
            >
              Load Calendar
            </button>
            <p className="mt-2 text-xs" style={{ color: "var(--ink-muted)" }}>
              Paste your own real Calendly URL to test
            </p>
          </div>
        </aside>

        {/* ── Main booking area ── */}
        <section className="flex-1 flex flex-col">
          <div
            className="px-6 py-5"
            style={{ borderBottom: "1px solid var(--border)" }}
          >
            <h1 className="font-serif text-2xl">Schedule a Site Visit</h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--ink-muted)" }}>
              Pick a time that works for you. No Calendly account needed.
            </p>
          </div>

          <div className="flex-1 p-6">
            <div
              className="w-full rounded-2xl overflow-hidden"
              style={{
                border: "1px solid var(--border)",
                minHeight: 680,
                background: "white",
              }}
            >
              {/* Idle — no URL yet */}
              {status === "idle" && (
                <div
                  className="h-full flex flex-col items-center justify-center gap-3 p-8 text-center"
                  style={{ minHeight: 680 }}
                >
                  <div className="text-5xl opacity-20">🗓</div>
                  <h3
                    className="font-serif text-xl"
                    style={{ color: "var(--ink)" }}
                  >
                    No calendar loaded
                  </h3>
                  <p
                    className="text-sm max-w-xs leading-relaxed"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {paramUrl
                      ? "Your calendar is being loaded…"
                      : "Paste a contractor's Calendly URL in the sidebar and click Load Calendar."}
                  </p>
                </div>
              )}

              {/* Loading spinner */}
              {status === "loading" && (
                <div
                  className="h-full flex items-center justify-center gap-3"
                  style={{ minHeight: 680 }}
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

              {/* Error */}
              {status === "error" && (
                <div
                  className="h-full flex flex-col items-center justify-center gap-3 p-8 text-center"
                  style={{ minHeight: 680 }}
                >
                  <div className="text-4xl">⚠️</div>
                  <h3
                    className="font-serif text-xl"
                    style={{ color: "#C53030" }}
                  >
                    Could not load calendar
                  </h3>
                  <p
                    className="text-sm max-w-xs leading-relaxed"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    The URL may be invalid, the event may be inactive, or the
                    Calendly script failed to load. Check the URL and try again.
                  </p>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setActiveUrl("");
                      router.replace("/schedule");
                    }}
                    className="mt-2 px-4 py-2 rounded-lg text-sm font-semibold"
                    style={{
                      background: "var(--sand)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    Try a different URL
                  </button>
                </div>
              )}

              {/* Calendly widget — always rendered when activeUrl is set so initInlineWidget can mount */}
              {activeUrl && (
                <div
                  style={{
                    display: status === "error" ? "none" : "block",
                    height: "100%",
                  }}
                >
                  <CalendlyInline
                    schedulingUrl={activeUrl}
                    onReady={handleReady}
                    onError={handleError}
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function SchedulePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SchedulePageContent />
    </Suspense>
  );
}
