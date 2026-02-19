"use client";

import Link from "next/link";
import { Contractor } from "@/lib/contractors";

interface Props {
  contractor: Contractor;
}

export default function ContractorCard({ contractor }: Props) {
  return (
    <div
      className="rounded-2xl overflow-hidden animate-fade-up"
      style={{ background: "white", border: "1px solid var(--border)" }}
    >
      <div className="h-2" style={{ background: contractor.avatarColor }} />
      <div className="p-6">
        {/* Avatar + name */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ background: contractor.avatarColor }}
          >
            {contractor.avatarInitials}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold text-base">{contractor.name}</h2>
            <p className="text-xs" style={{ color: "var(--clay)" }}>
              {contractor.specialty}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--ink-muted)" }}>
              📍 {contractor.location}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-xs font-bold">★ {contractor.rating}</div>
            <div className="text-xs" style={{ color: "var(--ink-muted)" }}>
              {contractor.reviews > 0 ? `${contractor.reviews} reviews` : "New"}
            </div>
          </div>
        </div>

        {/* Bio */}
        <p
          className="text-xs leading-relaxed mb-4"
          style={{ color: "var(--ink-muted)" }}
        >
          {contractor.bio}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {contractor.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{
                background: "var(--sand)",
                color: "var(--ink-muted)",
                border: "1px solid var(--border)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            href={`/contractors/${contractor.id}`}
            className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-center transition-all"
            style={{
              background: "var(--sand)",
              color: "var(--ink)",
              border: "1px solid var(--border)",
            }}
          >
            View Profile
          </Link>
          <Link
            href={`/contractors/${contractor.id}/book`}
            className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white text-center transition-all hover:-translate-y-0.5"
            style={{ background: "var(--clay)" }}
          >
            Book a Meeting
          </Link>
        </div>
      </div>
    </div>
  );
}
