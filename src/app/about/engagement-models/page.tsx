import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Work With Us | Engagement Models | DeepLearnHQ",
  description:
    "Three flexible engagement models: Project-Based, Dedicated Team, Consulting & Advisory. Choose what fits your needs. Start with a free 30-minute discovery call.",
  keywords:
    "software development engagement, dedicated development team, AI consulting, custom software, flexible pricing",
};

const engagementModels = [
  {
    id: "project-based",
    title: "Project-Based",
    subtitle: "Fixed scope. Fixed timeline. Fixed budget.",
    description:
      "You have a clear idea of what you need. We build it. Done.",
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
    typical:
      "\"Build an AI-powered chatbot for our customer support team.\" \"Migrate our legacy system to a modern stack.\" \"Launch an MVP to test a new product hypothesis.\"",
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
      "Your own Slack channel, video calls, standups",
    ],
    typical:
      "\"We need 3 engineers for 6 months to build our AI data pipeline.\" \"We want a dedicated team to maintain and improve our platform.\" \"Help us architect and build a complex system.\"",
    pricing: "$12–18k per senior engineer per month",
    pricingNote:
      "Minimum 3-month commitment. Volume discounts for larger teams.",
  },
  {
    id: "consulting-advisory",
    title: "Consulting & Advisory",
    subtitle: "Strategic guidance without the long-term commitment.",
    description:
      "You need expert input. An outside perspective. A roadmap. Direction on what to build next.",
    bestFor:
      "AI readiness assessments, technology audits, executive workshops, architecture reviews, strategic planning, decision-making support.",
    includes: [
      "1–4 week engagements (typically)",
      "Senior engineer and strategist input",
      "Written assessments and recommendations",
      "Architecture reviews and tech stack audits",
      "Executive workshops (board, C-level, engineering leadership)",
      "Deliverable: actionable roadmap or strategy document",
    ],
    typical:
      "\"Should we build this in-house or buy it? Why?\" \"We're considering AI. Where do we start?\" \"Our system is slow and unreliable. What's wrong and how do we fix it?\"",
    pricing: "$8–12k per week",
    pricingNote: "Most engagements run 2–4 weeks.",
  },
];

const startingSteps = [
  {
    step: "01",
    title: "Free Discovery Call (30 minutes)",
    description:
      "We talk. You tell us what you need. We listen for real. No pitch. No assumptions. Just understanding. We'll ask tough questions. Good questions. If we can help, we'll say so. If we can't, we'll point you somewhere that can.",
  },
  {
    step: "02",
    title: "Scope & Assessment",
    description:
      "We document what you need, outline constraints and risks, propose a path forward, and give you timeline and budget estimate. You might discover you don't need what you thought you needed. That's fine.",
  },
  {
    step: "03",
    title: "Proposal",
    description:
      "Written agreement. Clear terms. No surprises. You review it, ask questions, propose changes. We iterate until it makes sense for both sides.",
  },
  {
    step: "04",
    title: "Kickoff",
    description:
      "We start. Weekly check-ins. Transparent communication. You're never in the dark about progress, blockers, or next steps.",
  },
];

const whyChooseUs = [
  {
    title: "We ship fast.",
    description:
      "No meetings about meetings. No analysis paralysis. We move.",
  },
  {
    title: "We think long-term.",
    description:
      "Your success is our success. We're not here to extract value—we're here to build something that lasts.",
  },
  {
    title: "We learn alongside you.",
    description:
      "We're constantly shipping, constantly learning. That means you get modern practices, modern tech stacks, and thinking that's current.",
  },
  {
    title: "We teach.",
    description:
      "Part of our engagement is helping your team level up. By the end, you won't need us as much. That's the goal.",
  },
  {
    title: "We have skin in the game.",
    description:
      "Dedicated teams work better when we share some financial risk. We negotiate terms that align our success with yours.",
  },
];

const faqs = [
  {
    q: "How long are contracts?",
    a: "Project-Based: Fixed endpoint. Dedicated Team: Minimum 3 months, renew monthly after. Consulting: Per-week, so as short as 1 week.",
  },
  {
    q: "Can we switch models mid-engagement?",
    a: "Yes. If a Dedicated Team relationship winds down, you might move to Consulting for architectural guidance. We've done this many times.",
  },
  {
    q: "What if things change and we need to scale down?",
    a: "Dedicated Team model: 30 days notice, no penalty. Project-Based: We discuss scope changes and adjust timeline/budget accordingly.",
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
    q: "Can you start immediately?",
    a: "Usually, yes. Depends on team capacity and complexity. We'll tell you honestly during the discovery call.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, always. Any custom work is confidential unless you say otherwise.",
  },
  {
    q: "What if we're not happy with the work?",
    a: "We fix it. Project-Based work comes with a 90-day support window. Dedicated Team: We iterate until you're satisfied. Consulting: If we miss the mark, we make it right.",
  },
];

export default function EngagementModelsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#fdf8f6] pt-32 pb-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-[#1E6FD9] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/about"
              className="hover:text-[#1E6FD9] transition-colors"
            >
              About
            </Link>
            <span>/</span>
            <span className="text-gray-900">Engagement Models</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] mb-6 leading-tight">
              How to Work With Us.
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-[#1a1a1a] mb-4">
              Clear. Simple. Flexible.
            </p>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              We work the way that makes sense for you. Whether you need a
              one-time build, an extended team, or strategic guidance,
              there&apos;s a model that fits.
            </p>
          </div>
        </div>
      </section>

      {/* Three Engagement Models */}
      <section className="py-20 bg-white px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4 text-center">
            Three Engagement Models
          </h2>
          <p className="text-gray-600 text-lg text-center mb-16 max-w-2xl mx-auto">
            We believe in fair pricing. No inflated rate cards. No hidden fees.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {engagementModels.map((model) => (
              <div
                key={model.id}
                className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg hover:border-[#1E6FD9] transition-all duration-300 flex flex-col"
              >
                {/* Title */}
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-2">
                  {model.title}
                </h3>
                <p className="text-[#1E6FD9] font-semibold mb-4">
                  {model.subtitle}
                </p>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {model.description}
                </p>

                {/* Best For */}
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                    Best for
                  </p>
                  <p className="text-gray-600 text-sm">{model.bestFor}</p>
                </div>

                {/* Includes */}
                <div className="mb-6 flex-1">
                  <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                    What&apos;s included
                  </p>
                  <ul className="space-y-2">
                    {model.includes.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-gray-600 text-sm flex items-start gap-2"
                      >
                        <span className="text-[#1E6FD9] font-bold mt-0.5">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Typical engagement */}
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                    Typical engagement
                  </p>
                  <p className="text-gray-600 text-sm italic">{model.typical}</p>
                </div>

                {/* Pricing */}
                <div>
                  <p className="text-lg font-bold text-[#1a1a1a]">
                    {model.pricing}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    {model.pricingNote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Start Section */}
      <section className="py-20 bg-gray-50 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
            How We Start
          </h2>
          <p className="text-gray-600 text-lg mb-16 max-w-3xl">
            It&apos;s simple. Four steps.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {startingSteps.map((item, index) => (
              <div key={item.step} className="relative">
                {/* Connection line for larger screens */}
                {index < startingSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-[2px] bg-gray-200 z-0" />
                )}

                <div className="relative z-10">
                  <div className="w-16 h-16 bg-[#1E6FD9] rounded-full flex items-center justify-center text-white text-xl font-bold mb-5">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a1a] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose DeepLearnHQ */}
      <section className="py-20 bg-white px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-16">
            Why Choose DeepLearnHQ
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 rounded-xl p-8 border border-gray-200 hover:border-[#1E6FD9] hover:shadow-md transition-all"
              >
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 px-4 md:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-16">
            FAQ
          </h2>

          <div className="space-y-8">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border-b border-gray-200 pb-8 last:border-0 last:pb-0"
              >
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-3">
                  {faq.q}
                </h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0B0C0D] px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Talk?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Let&apos;s have a real conversation. No commitment. Just clarity.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#1E6FD9] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1859B3] transition-colors text-center"
            >
              Book a Free Discovery Call
            </Link>
            <Link
              href="mailto:hello@deeplearnhq.com"
              className="bg-white text-[#0B0C0D] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
            >
              Email Us Directly
            </Link>
          </div>

          <p className="text-gray-400 mt-8 text-sm">
            hello@deeplearnhq.com
          </p>
        </div>
      </section>
    </>
  );
}
