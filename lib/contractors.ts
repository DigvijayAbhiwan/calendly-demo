// src/lib/contractors.ts
// Static seed contractors — always visible in the listing.
// Registered contractors are stored in localStorage via useContractors hook.

export interface Contractor {
  id: string;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviews: number;
  bio: string;
  tags: string[];
  avatarInitials: string;
  avatarColor: string;
  calendlyUrl: string;
}

// Replace calendlyUrl values with real Calendly event URLs to enable live booking.
// Format: https://calendly.com/username/event-slug
// Find it: Calendly Dashboard → Event Types → Copy Link on any event.
export const SEED_CONTRACTORS: Contractor[] = [
  {
    id: "1",
    name: "Alex Reyes",
    specialty: "Kitchen & Bathroom Remodeling",
    location: "Austin, TX",
    rating: 4.9,
    reviews: 47,
    bio: "15 years specializing in high-end kitchen and bathroom transformations. Licensed and insured in Texas. Free estimates within 48 hours.",
    tags: ["Kitchen", "Bathroom", "Tiling", "Cabinetry"],
    avatarInitials: "AR",
    avatarColor: "#C4724A",
    calendlyUrl: process.env.DEMO_CALENDLY_URL_1 ?? "https://calendly.com/digvijay-abhiwan/30min",
  },
  {
    id: "2",
    name: "Maria Santos",
    specialty: "Roofing & Exterior",
    location: "Austin, TX",
    rating: 4.8,
    reviews: 62,
    bio: "Expert in residential and commercial roofing, siding, and gutters. Storm damage specialist with insurance claim experience.",
    tags: ["Roofing", "Siding", "Gutters", "Storm Repair"],
    avatarInitials: "MS",
    avatarColor: "#4A7C9E",
    calendlyUrl: process.env.DEMO_CALENDLY_URL_2 ?? "https://calendly.com/digvijay-abhiwan/30min",
  },
  {
    id: "3",
    name: "James Okafor",
    specialty: "HVAC & Electrical",
    location: "Austin, TX",
    rating: 4.7,
    reviews: 38,
    bio: "Certified HVAC technician and licensed electrician. Residential and light commercial. Same-day service available for emergencies.",
    tags: ["HVAC", "Electrical", "AC Install", "Rewiring"],
    avatarInitials: "JO",
    avatarColor: "#4A7C59",
    calendlyUrl: process.env.DEMO_CALENDLY_URL_3 ?? "https://calendly.com/digvijay-abhiwan/30min",
  },
  {
    id: "4",
    name: "Priya Nair",
    specialty: "Interior Design & Painting",
    location: "Austin, TX",
    rating: 5.0,
    reviews: 29,
    bio: "Interior design consultation, color planning, and full-service residential painting. Eco-friendly paints available.",
    tags: ["Interior Design", "Painting", "Color Consulting", "Wallpaper"],
    avatarInitials: "PN",
    avatarColor: "#7C4A9E",
    calendlyUrl: process.env.DEMO_CALENDLY_URL_4 ?? "https://calendly.com/digvijay-abhiwan/30min",
  },
];