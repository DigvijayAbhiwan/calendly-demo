"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useContractors } from "@/lib/useContractors";

export default function ContractorProfilePage() {
  const params = useParams();
  const { getContractor, hydrated } = useContractors();
  const contractor = hydrated ? getContractor(params.id as string) : undefined;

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

  return (
    <main
      className="min-h-[calc(100vh-56px)] px-6 py-10"
      style={{ background: "var(--sand)" }}
    >
      <div className="max-w-3xl mx-auto">
        <Link
          href="/contractors"
          className="inline-flex items-center gap-1 text-xs mb-6 hover:underline"
          style={{ color: "var(--ink-muted)" }}
        >
          ← All Contractors
        </Link>

        {/* Profile header */}
        <div
          className="rounded-2xl overflow-hidden mb-6"
          style={{ background: "white", border: "1px solid var(--border)" }}
        >
          <div className="h-3" style={{ background: contractor.avatarColor }} />
          <div className="p-8">
            <div className="flex items-start gap-6 flex-wrap">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
                style={{ background: contractor.avatarColor }}
              >
                {contractor.avatarInitials}
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-3xl font-serif mb-1">{contractor.name}</h1>
                <p
                  className="font-medium text-sm mb-1"
                  style={{ color: "var(--clay)" }}
                >
                  {contractor.specialty}
                </p>
                <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                  📍 {contractor.location}
                </p>
                <div className="flex items-center gap-3 mt-3 flex-wrap">
                  <span className="text-sm font-semibold">
                    ★ {contractor.rating}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {contractor.reviews > 0
                      ? `${contractor.reviews} verified reviews`
                      : "New contractor"}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: "#F0FBF4",
                      color: "var(--success)",
                      border: "1px solid #9EC9AD",
                    }}
                  >
                    ✓ Verified
                  </span>
                </div>
              </div>
              <Link
                href={`/contractors/${contractor.id}/book`}
                className="flex-shrink-0 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
                style={{ background: "var(--clay)" }}
              >
                Schedule a Visit
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 flex flex-col gap-6">
            <div
              className="rounded-2xl p-6"
              style={{ background: "white", border: "1px solid var(--border)" }}
            >
              <h2
                className="font-semibold mb-3 text-sm uppercase tracking-wider"
                style={{ color: "var(--ink-muted)" }}
              >
                About
              </h2>
              <p className="text-sm leading-relaxed">{contractor.bio}</p>
            </div>

            {contractor.tags.length > 0 && (
              <div
                className="rounded-2xl p-6"
                style={{
                  background: "white",
                  border: "1px solid var(--border)",
                }}
              >
                <h2
                  className="font-semibold mb-3 text-sm uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Specialties
                </h2>
                <div className="flex flex-wrap gap-2">
                  {contractor.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-sm px-3 py-1.5 rounded-full"
                      style={{
                        background: "var(--sand)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div
              className="rounded-2xl p-5 text-center"
              style={{ background: "var(--ink)", color: "white" }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-3"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Free Site Visit
              </p>
              <p
                className="text-sm mb-4 leading-relaxed"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                Book a free 30-minute on-site consultation. No commitment
                required.
              </p>
              <Link
                href={`/contractors/${contractor.id}/book`}
                className="block w-full py-3 rounded-xl text-sm font-semibold text-white text-center"
                style={{ background: "var(--clay)" }}
              >
                Check Availability →
              </Link>
            </div>

            <div
              className="rounded-2xl p-5"
              style={{ background: "white", border: "1px solid var(--border)" }}
            >
              <h3
                className="text-xs font-bold uppercase tracking-wider mb-3"
                style={{ color: "var(--ink-muted)" }}
              >
                Quick Facts
              </h3>
              {[
                ["Response time", "< 24 hours"],
                ["Consultations", "Free"],
                ["Licensed & insured", "Yes"],
                ["Service area", contractor.location],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between py-2 text-xs"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <span style={{ color: "var(--ink-muted)" }}>{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
