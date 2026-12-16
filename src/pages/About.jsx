import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  ShoppingBag,
  Sparkles,
  Target,
  Utensils,
  Wrench,
} from "lucide-react";
import Button from "../components/common/Button";

const reasons = [
  "Creative Strategies",
  "Transparent Reporting",
  "Dedicated Support",
  "Proven Results",
];

const values = [
  {
    title: "Creative-First Thinking",
    desc: "Scroll-stopping visuals and messaging crafted for your brand voice.",
  },
  {
    title: "Data-Backed Decisions",
    desc: "Every rupee of ad spend is tracked, analyzed, and optimized.",
  },
  {
    title: "Dedicated Account Care",
    desc: "Direct communication with our Coimbatore team—no bots or delays.",
  },
  {
    title: "ROI-Focused Execution",
    desc: "Campaigns built around real enquiries, leads, and business growth.",
  },
];

const approach = [
  ["01", "Understand", "We learn about your business, audience, and goals."],
  ["02", "Strategize", "We map out the right ad channels, creatives, and budget."],
  ["03", "Execute", "We launch your campaigns or website with clean precision."],
  ["04", "Optimize", "We refine targeting and creatives for stronger returns."],
];

const industries = [
  { icon: ShoppingBag, name: "Retail & Textiles" },
  { icon: HeartPulse, name: "Healthcare & Clinics" },
  { icon: GraduationCap, name: "Education & Coaching" },
  { icon: Building2, name: "Real Estate" },
  { icon: Utensils, name: "Restaurants & Cafes" },
  { icon: Wrench, name: "Local Services" },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About SIRI | Digital Marketing Agency in Coimbatore</title>
        <meta
          name="description"
          content="Learn about SIRI Digital Marketing Agency — your trusted digital marketing partner in Coimbatore."
        />
      </Helmet>

      {/* Curved Split Hero Banner */}
      <section className="relative overflow-hidden bg-[#FDF8F2]">
        <div className="relative mx-auto max-w-[1520px] px-4 pt-4 sm:px-6">
          <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] bg-[#4D0B17] shadow-xl lg:min-h-[420px]">
            {/* Right office photo */}
            <div className="relative h-64 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[52%]">
              <img
                src="/images/about-office.jpg"
                alt="SIRI Digital Marketing Agency modern workspace"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4D0B17] via-transparent to-transparent lg:hidden" />
            </div>

            {/* Deep burgundy curved wave overlay on left */}
            <div className="relative z-10 flex flex-col justify-center bg-gradient-to-br from-[#7A1829] via-[#6D1221] to-[#4A0B16] px-7 py-10 text-white lg:min-h-[420px] lg:w-[62%] lg:px-12 lg:py-14 lg:[clip-path:polygon(0_0,100%_0,84%_100%,0_100%)]">
              <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#E8B86D]">
                <span>About SIRI</span>
                <span className="h-[1px] w-16 bg-[#E8B86D]/60" />
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-md font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]"
              >
                Your Trusted
                <br />
                Digital Marketing
                <br />
                Partner
              </motion.h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-white/85 sm:text-base">
                We help businesses grow online with innovative strategies,
                creative solutions and measurable results.
              </p>
              <div className="mt-7">
                <Button to="/catalog" variant="gold">
                  Our Services
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Mission, Vision & Why Choose Us */}
      <section className="mx-auto max-w-[1520px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr_1.05fr]">
          {/* Our Mission */}
          <div className="flex items-start gap-4 rounded-2xl border border-[#EFE4D6] bg-white p-6 shadow-sm">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#6D1221]/10 text-[#6D1221]">
              <Target size={28} />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#1C1917]">
                Our Mission
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-[#57534E]">
                To empower businesses with result-driven digital marketing
                solutions.
              </p>
            </div>
          </div>

          {/* Our Vision */}
          <div className="flex items-start gap-4 rounded-2xl border border-[#EFE4D6] bg-white p-6 shadow-sm">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#6D1221]/10 text-[#6D1221]">
              <Lightbulb size={28} />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#1C1917]">
                Our Vision
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-[#57534E]">
                To be a leading digital marketing agency, inspiring growth
                worldwide.
              </p>
            </div>
          </div>

          {/* Why Choose Us Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#7A1829] via-[#6D1221] to-[#4A0B16] p-7 text-white shadow-lg">
            <svg
              className="pointer-events-none absolute bottom-3 right-4 h-24 w-28 text-white/10"
              viewBox="0 0 100 80"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="10" y="54" width="12" height="22" rx="2" />
              <rect x="30" y="42" width="12" height="34" rx="2" />
              <rect x="50" y="30" width="12" height="46" rx="2" />
              <rect x="70" y="16" width="12" height="60" rx="2" />
              <path
                d="M12 46 L42 30 L62 20 L84 6"
                stroke="currentColor"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            <h2 className="relative font-display text-xl font-bold text-white">
              Why Choose Us?
            </h2>
            <ul className="relative mt-4 space-y-2.5">
              {reasons.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-white/95"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#E8B86D]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Who We Are & Core Values */}
      <section className="border-y border-[#EFE4D6] bg-[#F8EFE4]/70 py-14">
        <div className="mx-auto grid max-w-[1520px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
              <span>Who We Are</span>
              <span className="h-[1px] w-14 bg-[#C89B7B]" />
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl">
              Helping Coimbatore Brands Stand Out Online
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#44403C] sm:text-base">
              Located on Cross Cut Road in Gandhipuram, SIRI Digital Marketing
              Agency was built to give local and growing businesses the same
              caliber of creative advertising and web presence as leading
              national brands.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#57534E]">
              Whether you are launching your first ad campaign or scaling an
              established business, we focus on clear communication, honest
              metrics, and measurable growth.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#EFE4D6] bg-white p-5 shadow-sm"
              >
                <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#6D1221]/10 text-[#6D1221]">
                  <Sparkles size={17} />
                </div>
                <h3 className="font-display text-base font-bold text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-[#57534E]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our 4-Step Growth Process */}
      <section className="mx-auto max-w-[1520px] px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
              <span>Our Approach</span>
              <span className="h-[1px] w-14 bg-[#C89B7B]" />
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
              Simple Process. Stronger Presence.
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map(([num, title, text]) => (
            <div
              key={num}
              className="rounded-2xl border border-[#EFE4D6] bg-white p-6 shadow-sm"
            >
              <span className="font-accent text-3xl font-bold text-[#6D1221]">
                {num}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#1C1917]">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-5 text-[#57534E]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Industries We Serve + CTA */}
      <section className="mx-auto max-w-[1520px] px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-[#EFE4D6] bg-white p-7 shadow-sm lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
                Industries We Serve
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#1C1917] sm:text-3xl">
                Tailored Strategies Across Sectors
              </h2>
            </div>
            <Button to="/contact">Partner With Us</Button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {industries.map(({ icon: Icon, name }) => (
              <div
                key={name}
                className="flex flex-col items-center rounded-2xl border border-[#EFE4D6] bg-[#FDF8F2] p-4 text-center"
              >
                <div className="mb-2.5 grid h-10 w-10 place-items-center rounded-full bg-[#6D1221]/10 text-[#6D1221]">
                  <Icon size={19} />
                </div>
                <span className="text-xs font-bold text-[#1C1917]">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
