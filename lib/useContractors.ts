"use client";

import { useEffect, useState } from "react";
import { SEED_CONTRACTORS, Contractor } from "./contractors";

const STORAGE_KEY = "bb_contractors";

function generateId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

const COLORS = ["#C4724A", "#4A7C9E", "#4A7C59", "#7C4A9E", "#9E4A6A", "#4A659E", "#7C724A"];
function pickColor(name: string): string {
  let hash = 0;
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) & 0xffffffff;
  return COLORS[Math.abs(hash) % COLORS.length];
}

function readFromStorage(): Contractor[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Contractor[];
  } catch {
    return [];
  }
}

function writeToStorage(contractors: Contractor[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contractors));
  } catch {
    console.error("Could not save to localStorage");
  }
}

export function useContractors() {
  const [registered, setRegistered] = useState<Contractor[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setRegistered(readFromStorage());
    setHydrated(true);
  }, []);

  const all: Contractor[] = [...SEED_CONTRACTORS, ...registered];

  function getContractor(id: string): Contractor | undefined {
    return all.find((c) => c.id === id);
  }

  function registerContractor(input: {
    name: string;
    specialty: string;
    location: string;
    calendlyUrl: string;
  }): Contractor {
    const newContractor: Contractor = {
      id: generateId(),
      name: input.name.trim(),
      specialty: input.specialty.trim() || "General Contractor",
      location: input.location.trim() || "Location not specified",
      calendlyUrl: input.calendlyUrl.trim(),
      rating: 5.0,
      reviews: 0,
      bio: `${input.name.trim()} is a verified contractor on BuildBridge.`,
      tags: input.specialty
        ? input.specialty.split(/[,/]/).map((t) => t.trim()).filter(Boolean)
        : [],
      avatarInitials: getInitials(input.name),
      avatarColor: pickColor(input.name),
    };

    const updated = [...registered, newContractor];
    setRegistered(updated);
    writeToStorage(updated);
    return newContractor;
  }

  return { all, getContractor, registerContractor, hydrated };
}