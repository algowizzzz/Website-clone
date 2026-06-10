import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Client Stories | DeepLearnHQ",
  description:
    "Founders, CTOs, and executives who've built with DeepLearnHQ. 55+ verified reviews on Clutch. 4.9 out of 5 stars.",
  keywords: "client testimonials, reviews, Clutch, social proof, success stories",
};

const testimonials = [
  {
    quote:
      "DeepLearnHQ understood my vision from the beginning of the project, collaborated and gave feedback on goal objectives, was consistent with scheduled meetings and punctual despite time zone differences. The team truly cared about the success of the app build.",
    name: "Kimberly A. Dalius",
    role: "Founder & CEO",
    company: "Pauseitive LLC",
    industry: "Mental Wellness",
  },
  {
    quote:
      "Working with DeepLearnHQ felt like having a co-founder who happened to be an entire engineering team. They challenged our assumptions and delivered a product that exceeded our vision.",
    name: "Jason Rivera",
    role: "Founder",
    company: "PartyShark LLC",
    industry: "Entertainment",
  },
  {
    quote:
      "DeepLearnHQ understood the complexity of fuel logistics from day one. Their solution handles everything from safety compliance to customer delight, and it scales beautifully across our markets.",
    name: "Ahmed Al-Rashidi",
    role: "Chief Digital Officer",
    company: "OOMCO Petroleum",
    industry: "Energy & Logistics",
  },
  {
    quote:
      "DeepLearnHQ gave us the technical edge we needed to compete with the big players. Their architecture handles our growth without breaking a sweat.",
    name: "Priya Sharma",
    role: "CTO",
    company: "Foodly Technologies",
    industry: "FoodTech",
  },
  {
    quote:
      "DeepLearnHQ turned our vision of a connected forest into reality. Their engineering team tackled the hardest geospatial and IoT challenges we threw at them.",
    name: "Dr. Elena Vasquez",
    role: "Executive Director",
    company: "Forest Fusion Foundation",
    industry: "Environmental Tech",
  },
  {
    quote:
      "The experience far exceeded our expectations. DeepLearnHQ was professional, knowledgeable, and very accommodating to our timeline and goals.",
    name: "Product Manager",
    role: "Product Manager",
    company: "Swatch Group",
    industry: "Luxury & Gaming",
  },
];

const clutchStats = [
  { value: "4.9/5", label: "Clutch Rating" },
  { value: "55+", label: "Verified Reviews" },
  { value: "98%", label: "Would Recommend" },
  { value: "#1", label: "Top App Developer, North America" },
];

const whyChooseUs = [
  {
    title: "Senior-only engineering",
    description:
      "Every project is led and built by senior engineers — no juniors learning on your dime.",
  },
  {
    title: "Transparent communication",
    description:
      "Weekly syncs, shared roadmaps, and direct Slack access. No black-box development.",
  },
  {
    title: "End-to-end ownership",
    description:
      "From discovery to deployment, we own the outcome — not just the task list.",
  },
  {
    title: "On-time, on-budget delivery",
    description:
      "We scope carefully upfront so there are no surprise invoices or missed deadlines.",
  },
  {
    title: "Long-term partnership mindset",
    description:
      "We invest in understanding your business so every build compounds on the last.",
  },
];

const projectTypes = [
  "AI/ML Products",
  "Mobile Apps",
  "Web Platforms",
  "Data Pipelines",
  "Cloud Migrations",
  "EdTech Systems",
  "Fintech Platforms",
  "Healthcare Tech",
  "Enterprise SaaS",
];

export default function ClientsPage() {
  return (
    <>
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section
        style={{ backgroundColor: "#f5f5f5", paddingTop: "8rem", paddingBottom: "3rem" }}
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2 mb-8"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.8rem",
              color: "#777169",
            }}
          >
            <Link href="/about" style={{ color: "#777169", textDecoration: "none" }}>
              About
            </Link>
            <span>/</span>
            <span style={{ color: "#4e4e4e" }}>Client Stories</span>
          </nav>

          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-5"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            Social Proof
          </p>

          {/* H1 */}
          <h1
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontWeight: 300,
              fontSize: "clamp(2.75rem, 5vw, 4rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.08,
              color: "#000000",
              marginBottom: "1.25rem",
            }}
          >
            Don&apos;t take our word for it.
          </h1>

          {/* Subtext */}
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "1.0625rem",
              color: "#4e4e4e",
              lineHeight: 1.7,
              maxWidth: "540px",
            }}
          >
            Founders, CTOs, and executives who&apos;ve built with us. 55+ verified
            reviews on Clutch. 4.9 out of 5 stars.
          </p>
        </div>
      </section>

      {/* ── 2. CLUTCH STATS BAR ──────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#ffffff", paddingTop: "2.5rem", paddingBottom: "2.5rem" }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {clutchStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontWeight: 300,
                    fontSize: "clamp(2.25rem, 4vw, 3rem)",
                    letterSpacing: "-0.02em",
                    color: "#000000",
                    lineHeight: 1,
                    marginBottom: "0.4rem",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.78rem",
                    color: "#777169",
                    letterSpacing: "0.04em",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. TESTIMONIALS GRID ─────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#f5f5f5", paddingTop: "3.5rem", paddingBottom: "3.5rem" }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "20px",
                  boxShadow:
                    "rgba(0,0,0,0.06) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 1px 2px",
                  padding: "1.75rem",
                  position: "relative",
                }}
              >
                {/* Industry tag — top-right */}
                <span
                  style={{
                    position: "absolute",
                    top: "1.25rem",
                    right: "1.25rem",
                    backgroundColor: "#f5f5f5",
                    color: "#777169",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "0.25rem 0.65rem",
                    borderRadius: "999px",
                  }}
                >
                  {t.industry}
                </span>

                {/* Stars */}
                <div style={{ display: "flex", gap: "2px", marginBottom: "0.85rem" }}>
                  {"★★★★★".split("").map((star, i) => (
                    <span key={i} style={{ color: "#F59E0B", fontSize: "1rem" }}>
                      {star}
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <blockquote
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontStyle: "italic",
                    fontSize: "0.875rem",
                    lineHeight: 1.75,
                    color: "#4e4e4e",
                    marginBottom: "1.25rem",
                    paddingRight: "2.5rem",
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      color: "#000000",
                      marginBottom: "0.15rem",
                    }}
                  >
                    {t.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.78rem",
                      color: "#777169",
                    }}
                  >
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. WHY CLIENTS CHOOSE US ─────────────────────────────────────── */}
      <section style={{ backgroundColor: "#ffffff", paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            Why Us
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontWeight: 300,
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              color: "#000000",
              marginBottom: "2rem",
            }}
          >
            What makes partnerships work.
          </h2>

          {/* 2-column list */}
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-5">
            {whyChooseUs.map((item) => (
              <div key={item.title}>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 500,
                    fontSize: "0.9375rem",
                    color: "#000000",
                    marginBottom: "0.2rem",
                  }}
                >
                  <span style={{ color: "#777169", marginRight: "0.5rem" }}>—</span>
                  {item.title}
                </p>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.8125rem",
                    color: "#777169",
                    lineHeight: 1.65,
                    paddingLeft: "1.1rem",
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. PROJECT TYPES ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#f5f2ef", paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            What We Build
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontWeight: 300,
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              color: "#000000",
              marginBottom: "1.75rem",
            }}
          >
            Across every service we offer.
          </h2>

          {/* Pill tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {projectTypes.map((type) => (
              <span
                key={type}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.8125rem",
                  color: "#4e4e4e",
                  backgroundColor: "#ffffff",
                  borderRadius: "999px",
                  padding: "0.4rem 1rem",
                  boxShadow:
                    "rgba(0,0,0,0.06) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 1px 2px",
                  fontWeight: 450,
                  letterSpacing: "0.01em",
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CTA ───────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#000000", paddingTop: "3.5rem", paddingBottom: "3.5rem" }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontWeight: 300,
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              color: "#ffffff",
              marginBottom: "2rem",
            }}
          >
            Ready to be our next success story?
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              justifyContent: "center",
            }}
          >
            <Link
              href="/contact"
              className="rounded-full"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                fontSize: "0.875rem",
                backgroundColor: "#ffffff",
                color: "#000000",
                padding: "0.7rem 1.75rem",
                textDecoration: "none",
                letterSpacing: "0.01em",
              }}
            >
              Start a Conversation
            </Link>

            <a
              href="https://clutch.co"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                fontSize: "0.875rem",
                backgroundColor: "transparent",
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.4)",
                padding: "0.7rem 1.75rem",
                textDecoration: "none",
                letterSpacing: "0.01em",
              }}
            >
              View Clutch Profile
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
