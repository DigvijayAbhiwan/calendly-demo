import Link from "next/link";

export default function Home() {
  return (
    <main
      className="min-h-[calc(100vh-56px)] flex flex-col items-center justify-center px-6 py-20"
      style={{ background: "var(--sand)" }}
    >
      <div className="text-center max-w-xl animate-fade-up">
        <p
          className="text-xs font-bold uppercase tracking-widest mb-4"
          style={{ color: "var(--clay)" }}
        >
          Homeowner · Contractor Marketplace
        </p>
        <h1
          className="text-5xl font-serif mb-5 leading-tight"
          style={{ color: "var(--ink)" }}
        >
          Find a contractor.
          <br />
          <em>Book a meeting instantly.</em>
        </h1>
        <p className="text-base mb-12" style={{ color: "var(--ink-muted)" }}>
          Browse trusted local contractors and schedule a site visit directly
          inside the platform — no redirects, no Calendly account needed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contractors"
            className="px-8 py-4 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{ background: "var(--clay)" }}
          >
            Browse Contractors →
          </Link>
          <Link
            href="/contractor/register"
            className="px-8 py-4 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5"
            style={{
              background: "var(--cream)",
              color: "var(--ink)",
              border: "1.5px solid var(--border)",
            }}
          >
            I'm a Contractor
          </Link>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
        {[
          {
            num: "01",
            title: "Browse contractors",
            body: "View profiles, specialties, ratings, and availability for local contractors.",
          },
          {
            num: "02",
            title: "Book a meeting",
            body: "Click 'Schedule a Visit' on any profile — the calendar opens right inside the app.",
          },
          {
            num: "03",
            title: "Get the job done",
            body: "Meet on-site, discuss your project, and move forward with confidence.",
          },
        ].map(({ num, title, body }) => (
          <div
            key={num}
            className="p-6 rounded-2xl"
            style={{
              background: "var(--cream)",
              border: "1px solid var(--border)",
            }}
          >
            <div
              className="text-xs font-bold mb-3"
              style={{ color: "var(--clay)" }}
            >
              {num}
            </div>
            <h3 className="font-semibold mb-2 text-sm">{title}</h3>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              {body}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
