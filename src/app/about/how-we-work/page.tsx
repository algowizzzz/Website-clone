import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How We Work | Process & Engagement | DeepLearnHQ",
  description:
    "Disciplined process. Flexible engagement. Fixed on outcomes. Six-step framework, three engagement models, and everything you need to know before reaching out.",
  keywords:
    "software development process, AI development methodology, engagement models, dedicated team, consulting, project-based development",
};

const steps = [
  {
    number: "01",
    title: "Discover",
    tagline: "What are we actually solving?",
    description:
      "We start by listening. We interview your stakeholders, map your constraints, and get specific about success. This phase is critical because 80% of project failures aren't technical — they're due to misaligned expectations.",
    whatHappens: [
      "Problem mapping and stakeholder interviews",
      "Current state assessment (existing systems, data, workflows)",
      "Success metrics defined in writing",
      "Competitive landscape review (if applicable)",
    ],
    output: "A clear problem statement and project charter",
  },
  {
    number: "02",
    title: "Design",
    tagline: "How will this work?",
    description:
      "After we understand the problem, we sketch solutions. We wireframe flows, map data architecture, and prototype the AI components. Bad design kills good technology. You'll see multiple options, not one pretty mockup.",
    whatHappens: [
      "User flow and data architecture design",
      "AI/ML approach evaluation (model, training data, deployment strategy)",
      "Interactive prototypes (not final design)",
      "Design review with your team — iterate until aligned",
    ],
    output: "Approved design spec and technical architecture",
  },
  {
    number: "03",
    title: "Build",
    tagline: "Let's make it real.",
    description:
      "Now we code. We pair experienced engineers with domain experts on your team. We work in two-week sprints, ship working software every sprint, and keep technical debt low.",
    whatHappens: [
      "Agile development in two-week sprints",
      "Daily standups with your team",
      "Code review and CI/CD pipeline (nothing ships without testing)",
      "Integration with your systems (APIs, databases, authentication)",
    ],
    output: "Functioning software, demoed every sprint",
  },
  {
    number: "04",
    title: "Test",
    tagline: "Does it actually work?",
    description:
      "Testing isn't the final step — it's continuous. While engineers build, QA tests. We load-test, security-test, and run real data against the AI models. We catch edge cases before users do.",
    whatHappens: [
      "Functional testing against requirements",
      "Performance and load testing",
      "Security audit and penetration testing (if applicable)",
      "Real-world data validation",
      "User acceptance testing with your stakeholders",
    ],
    output: "Test report and sign-off",
  },
  {
    number: "05",
    title: "Launch",
    tagline: "Go live, carefully.",
    description:
      "Launches fail not because software is broken, but because people aren't ready. We plan the rollout, train your team, set up monitoring, and have a rollback plan. We don't disappear on day one.",
    whatHappens: [
      "Phased rollout planning (not a big bang, unless you're sure)",
      "Team training and documentation",
      "Production environment setup and monitoring",
      "Go-live coordination",
      "24/7 support during the first week",
    ],
    output: "Live system, trained team, documented handoff",
  },
  {
    number: "06",
    title: "Evolve",
    tagline: "What did we learn?",
    description:
      "After launch, we measure. Did it hit the success metrics we defined in month one? What's being used? What isn't? We gather data and iterate. Your software gets smarter because it learns from reality.",
    whatHappens: [
      "Weekly check-ins for the first month",
      "Usage analytics and performance monitoring",
      "User feedback collection",
      "Roadmap for next improvements",
      "Long-term support retainer (optional but recommended)",
    ],
    output: "Data-driven roadmap for version 2.0",
  },
];

const tools = [
  {
    name: "Agile/Scrum",
    detail:
      "Two-week sprints, daily standups, weekly demos. You always know what's happening.",
  },
  {
    name: "CI/CD",
    detail:
      "Code is tested and deployed automatically. No manual errors, no \"works on my machine.\"",
  },
  {
    name: "Design Thinking",
    detail: "We ask \"why\" five times before jumping to solutions.",
  },
  {
    name: "Infrastructure as Code",
    detail:
      "Your environment is version-controlled and reproducible. Not fragile.",
  },
  {
    name: "Documentation",
    detail:
      "Every system is documented. You won't be stuck on tribal knowledge when we hand it off.",
  },
  {
    name: "AI-First Architecture",
    detail:
      "We design for model governance, A/B testing, and continuous improvement from day one.",
  },
];

const engagementModels = [
  {
    id: "project-based",
    title: "Project-Based",
    subtitle: "Fixed scope. Fixed timeline. Fixed budget.",
    description: "You have a clear idea of what you need. We build it. Done.",
    bestFor:
      "MVPs, feature releases, one-time builds, migration projects, anything with a defined endpoint.",
    includes: [
      "Scope definition and statement of work",
      "Fixed deadline (typically 4–16 weeks)",
      "Fixed price (no surprises)",
      "Weekly check-ins",
      "Delivered codebase and documentation",
      "90-day support window",
    ],
    pricing: "$40–80k typical range",
    pricingNote:
      "Some smaller projects run $15–30k. Some complex builds run $100k+. We'll be honest about what yours costs.",
  },
  {
    id: "dedicated-team",
    title: "Dedicated Team",
    subtitle: "Your extended engineering team.",
    description:
      "You need more capacity. We become part of your organization. Flexible, scalable, long-term.",
    bestFor:
      "Ongoing product development, sustained innovation, companies scaling engineering capacity, multi-year partnerships.",
    includes: [
      "Dedicated team (2–8 engineers, or custom size)",
      "Monthly retainer billing",
      "Flexible scope (adapt as priorities change)",
      "Direct integration with your team",
      "Quarterly planning meetings",
      "Scale up or down with 30 days notice",
    ],
    pricing: "$12–18k per senior engineer / month",
    pricingNote: "Minimum 3-month commitment. Volume discounts for larger teams.",
  },
  {
    id: "consulting-advisory",
    title: "Consulting & Advisory",
    subtitle: "Strategic guidance without the long-term commitment.",
    description:
      "You need expert input, an outside perspective, a roadmap, or direction on what to build next.",
    bestFor:
      "AI readiness assessments, technology audits, executive workshops, architecture reviews, strategic planning.",
    includes: [
      "1–4 week engagements (typically)",
      "Senior engineer and strategist input",
      "Written assessments and recommendations",
      "Architecture reviews and tech stack audits",
      "Executive workshops (board, C-level, engineering leadership)",
      "Deliverable: actionable roadmap or strategy document",
    ],
    pricing: "$8–12k per week",
    pricingNote: "Most engagements run 2–4 weeks.",
  },
];

const startingSteps = [
  {
    step: "01",
    title: "Discovery Call",
    description:
      "30 minutes. No pitch. We listen for real and ask the hard questions. If we can help, we say so. If we can't, we point you somewhere that can.",
  },
  {
    step: "02",
    title: "Scope & Assessment",
    description:
      "We document what you need, outline constraints and risks, propose a path forward, and give you a timeline and budget estimate.",
  },
  {
    step: "03",
    title: "Proposal",
    description:
      "Written agreement. Clear terms. No surprises. We iterate until it makes sense for both sides.",
  },
  {
    step: "04",
    title: "Kickoff",
    description:
      "We start. Weekly check-ins. Transparent communication. You're never in the dark about progress, blockers, or next steps.",
  },
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most projects ship in 12–16 weeks. Smaller projects take 8 weeks. Larger platform rebuilds take 20+ weeks. We'll give you a timeline after the Discover phase.",
  },
  {
    q: "What if we need changes mid-project?",
    a: "Expected and normal. Agile methodology means you can adjust priorities every sprint. We'll re-baseline the timeline and budget if scope shifts. No surprises.",
  },
  {
    q: "Do we need to dedicate our team full-time?",
    a: "You'll need one person (ideally technical) embedded with our team. They approve decisions, provide feedback, and learn the system deeply. Your broader team shows up for demos and major reviews.",
  },
  {
    q: "What happens after launch?",
    a: "We transition from project team to support and evolution. Most clients keep us on a retainer for monitoring, updates, and feature development. The code is always yours.",
  },
  {
    q: "How much does this cost?",
    a: "A small feature: $50K–$100K. A mid-sized product: $200K–$400K. A platform rebuild: $500K+. We give a fixed bid after the Discover phase.",
  },
  {
    q: "Can you work with our existing stack?",
    a: "Almost always. We've integrated with legacy systems, modern SaaS platforms, on-premise, cloud, and hybrid. Tell us what you're running and we'll assess.",
  },
  {
    q: "How long are contracts?",
    a: "Project-Based: fixed endpoint. Dedicated Team: minimum 3 months, renew monthly after. Consulting: per-week, so as short as 1 week.",
  },
  {
    q: "Can we switch engagement models mid-way?",
    a: "Yes. If a Dedicated Team relationship winds down, you might move to Consulting for architectural guidance. We've done this many times.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes. We've worked with pre-revenue companies and Series A startups. Budget might be tighter, but the model is the same.",
  },
  {
    q: "What's your typical client size?",
    a: "We work with companies from 5 people to Fortune 500. We work best in the 30–500 person range.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, always. Any custom work is confidential unless you say otherwise.",
  },
  {
    q: "What if we're not happy with the work?",
    a: "We fix it. Project-Based work comes with a 90-day support window. Dedicated Team: we iterate until you're satisfied. Consulting: if we miss the mark, we make it right.",
  },
];

const cardStyle = {
  borderRadius: "20px",
  boxShadow:
    "rgba(0,0,0,0.06) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 1px 2px",
};

export default function HowWeWorkPage() {
  return (
    <>
      {/* ── 1. Hero ────────────────────────────────────────────────────── */}
      <section
        className="px-4 md:px-8 lg:px-16 pt-32 pb-12"
        style={{ backgroundColor: "#f5f5f5" }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-8" style={{ color: "#777169" }}>
            <Link href="/about" className="hover:opacity-70 transition-opacity">
              About
            </Link>
            <span>/</span>
            <span style={{ color: "#000000" }}>How We Work</span>
          </div>

          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            Process &amp; Engagement
          </p>

          {/* H1 */}
          <h1
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(2.75rem, 5vw, 4rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.08,
              fontWeight: 300,
              color: "#000000",
              marginBottom: "1.25rem",
            }}
          >
            From zero to shipped.
          </h1>

          {/* Subtext */}
          <p
            className="max-w-2xl text-base leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
          >
            Disciplined process. Flexible engagement. Fixed on outcomes. Here&apos;s
            how we work with every client — from discovery to launch to evolution.
          </p>
        </div>
      </section>

      {/* ── 2. Our Process ────────────────────────────────────────────── */}
      <section className="py-14 px-4 md:px-8 lg:px-16" style={{ backgroundColor: "#ffffff" }}>
        <div className="max-w-4xl mx-auto">
          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            The Process
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              fontWeight: 300,
              color: "#000000",
              marginBottom: "2.5rem",
            }}
          >
            Six steps. Every project.
          </h2>

          <div>
            {steps.map((step, idx) => (
              <div
                key={step.number}
                className={idx < steps.length - 1 ? "border-b border-[#f0f0f0] pb-8 mb-8" : ""}
              >
                <div className="flex items-start gap-6">
                  {/* Large muted number */}
                  <span
                    style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                      fontWeight: 300,
                      color: "#e5e5e5",
                      lineHeight: 1,
                      minWidth: "3rem",
                      userSelect: "none",
                    }}
                  >
                    {step.number}
                  </span>

                  <div className="flex-1">
                    {/* Step title + tagline */}
                    <div className="mb-2">
                      <h3
                        style={{
                          fontFamily: '"Cormorant Garamond", serif',
                          fontSize: "1.35rem",
                          fontWeight: 300,
                          color: "#000000",
                          letterSpacing: "-0.01em",
                          lineHeight: 1.2,
                        }}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="italic text-sm mt-0.5"
                        style={{ fontFamily: "Inter, sans-serif", color: "#777169" }}
                      >
                        {step.tagline}
                      </p>
                    </div>

                    {/* Description */}
                    <p
                      className="text-sm leading-relaxed mb-3"
                      style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                    >
                      {step.description}
                    </p>

                    {/* What happens */}
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.15em] mb-2"
                      style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
                    >
                      What happens
                    </p>
                    <ul className="mb-3 space-y-1">
                      {step.whatHappens.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm"
                          style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                        >
                          <span style={{ color: "#777169", marginTop: "2px", flexShrink: 0 }}>–</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Output badge */}
                    <div
                      className="inline-block px-3 py-1.5 rounded-full"
                      style={{ backgroundColor: "#f5f5f5" }}
                    >
                      <span
                        className="text-xs font-semibold"
                        style={{ fontFamily: "Inter, sans-serif", color: "#777169" }}
                      >
                        Output:{" "}
                      </span>
                      <span
                        className="text-xs"
                        style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                      >
                        {step.output}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Tools & Methods ────────────────────────────────────────── */}
      <section className="py-12 px-4 md:px-8 lg:px-16" style={{ backgroundColor: "#f5f5f5" }}>
        <div className="max-w-7xl mx-auto">
          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            How We Stay Clean
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              fontWeight: 300,
              color: "#000000",
              marginBottom: "2rem",
            }}
          >
            Tools &amp; methodologies.
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="p-5"
                style={{ backgroundColor: "#ffffff", ...cardStyle }}
              >
                <h3
                  className="mb-1.5"
                  style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: "1.1rem",
                    fontWeight: 300,
                    color: "#000000",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {tool.name}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                >
                  {tool.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Engagement Models ──────────────────────────────────────── */}
      <section className="py-14 px-4 md:px-8 lg:px-16" style={{ backgroundColor: "#ffffff" }}>
        <div className="max-w-7xl mx-auto">
          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            Engagement
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              fontWeight: 300,
              color: "#000000",
              marginBottom: "2.5rem",
            }}
          >
            Three ways to work with us.
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {engagementModels.map((model) => (
              <div
                key={model.id}
                className="p-6 flex flex-col"
                style={{ backgroundColor: "#ffffff", ...cardStyle }}
              >
                {/* Title */}
                <h3
                  className="mb-1"
                  style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: "1.35rem",
                    fontWeight: 300,
                    color: "#000000",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.2,
                  }}
                >
                  {model.title}
                </h3>

                {/* Subtitle */}
                <p
                  className="italic text-sm mb-3"
                  style={{ fontFamily: "Inter, sans-serif", color: "#777169" }}
                >
                  {model.subtitle}
                </p>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                >
                  {model.description}
                </p>

                {/* Best for */}
                <div className="mb-4 pb-4 border-b border-[#f0f0f0]">
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.15em] mb-1"
                    style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
                  >
                    Best for
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                  >
                    {model.bestFor}
                  </p>
                </div>

                {/* Includes */}
                <div className="mb-4 flex-1">
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.15em] mb-2"
                    style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
                  >
                    Includes
                  </p>
                  <ul className="space-y-1.5">
                    {model.includes.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs"
                        style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                      >
                        <span style={{ color: "#777169", marginTop: "2px", flexShrink: 0 }}>✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing */}
                <div
                  className="rounded-xl px-4 py-3 mt-auto"
                  style={{ backgroundColor: "#f5f5f5" }}
                >
                  <p
                    className="font-semibold text-sm"
                    style={{ fontFamily: "Inter, sans-serif", color: "#000000" }}
                  >
                    {model.pricing}
                  </p>
                  <p
                    className="text-xs mt-0.5 leading-snug"
                    style={{ fontFamily: "Inter, sans-serif", color: "#777169" }}
                  >
                    {model.pricingNote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. How We Start ───────────────────────────────────────────── */}
      <section className="py-12 px-4 md:px-8 lg:px-16" style={{ backgroundColor: "#f5f2ef" }}>
        <div className="max-w-7xl mx-auto">
          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            Getting Started
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              fontWeight: 300,
              color: "#000000",
              marginBottom: "2.5rem",
            }}
          >
            Four steps to kickoff.
          </h2>

          {/* Horizontal timeline */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {startingSteps.map((item, index) => (
              <div key={item.step} className="relative">
                {/* Connector line */}
                {index < startingSteps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-4 left-[calc(100%_-_0.75rem)] w-full h-px z-0"
                    style={{ backgroundColor: "#e5e0d9" }}
                  />
                )}

                <div className="relative z-10">
                  {/* Step number */}
                  <span
                    style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "1.5rem",
                      fontWeight: 300,
                      color: "#000000",
                      letterSpacing: "-0.01em",
                      display: "block",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {item.step}
                  </span>

                  <h3
                    className="mb-2"
                    style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "1.05rem",
                      fontWeight: 300,
                      color: "#000000",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FAQ ────────────────────────────────────────────────────── */}
      <section className="py-14 px-4 md:px-8 lg:px-16" style={{ backgroundColor: "#ffffff" }}>
        <div className="max-w-7xl mx-auto">
          {/* Label */}
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "#777169", fontFamily: "Inter, sans-serif" }}
          >
            Common Questions
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              fontWeight: 300,
              color: "#000000",
              marginBottom: "2.5rem",
            }}
          >
            Before you reach out.
          </h2>

          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
            {faqs.map((faq, idx) => (
              <div key={idx}>
                <p
                  className="text-sm font-semibold mb-1.5 leading-snug"
                  style={{ fontFamily: "Inter, sans-serif", color: "#000000" }}
                >
                  {faq.q}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "Inter, sans-serif", color: "#4e4e4e" }}
                >
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. CTA ────────────────────────────────────────────────────── */}
      <section
        className="py-14 px-4 md:px-8 lg:px-16"
        style={{ backgroundColor: "#000000" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              letterSpacing: "-0.02em",
              fontWeight: 300,
              color: "#ffffff",
              marginBottom: "0.75rem",
            }}
          >
            Let&apos;s schedule your discovery call.
          </h2>

          <p
            className="text-sm mb-8"
            style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.6)" }}
          >
            Free. 30 minutes. We ask the hard questions first.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="rounded-full px-7 py-3 text-sm font-semibold transition-opacity hover:opacity-90 text-center"
              style={{
                fontFamily: "Inter, sans-serif",
                backgroundColor: "#ffffff",
                color: "#000000",
              }}
            >
              Book a Discovery Call
            </Link>
            <Link
              href="mailto:hello@deeplearnhq.com"
              className="rounded-full px-7 py-3 text-sm font-semibold transition-opacity hover:opacity-70 text-center"
              style={{
                fontFamily: "Inter, sans-serif",
                border: "1px solid rgba(255,255,255,0.4)",
                color: "#ffffff",
                backgroundColor: "transparent",
              }}
            >
              Email Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
