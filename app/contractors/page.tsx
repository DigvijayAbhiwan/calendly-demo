"use client";

import Link from "next/link";
import { useContractors } from "@/lib/useContractors";
import ContractorCard from "@/components/ContractorCard";

export default function ContractorsPage() {
  const { all, hydrated } = useContractors();

  return (
    <main
      className="min-h-[calc(100vh-56px)] px-6 py-10"
      style={{ background: "var(--sand)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: "var(--clay)" }}
            >
              Verified Contractors
            </p>
            <h1 className="text-4xl font-serif mb-2">Find your contractor</h1>
            <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
              Browse profiles and book a free site visit directly — no account
              needed.
            </p>
          </div>
          <Link
            href="/contractor/register"
            className="flex-shrink-0 px-4 py-2.5 rounded-xl text-xs font-semibold text-white"
            style={{ background: "var(--clay)" }}
          >
            + Register as Contractor
          </Link>
        </div>

        {/* Loading skeleton while localStorage hydrates */}
        {!hydrated ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="rounded-2xl h-64 animate-pulse"
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                }}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {all.map((contractor) => (
              <ContractorCard key={contractor.id} contractor={contractor} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
