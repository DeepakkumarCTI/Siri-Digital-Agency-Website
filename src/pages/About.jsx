import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  HeartPulse,
  Home as HomeIcon,
  Lightbulb,
  ShoppingCart,
  Store,
  Target,
  Utensils,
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
    image: "/images/about-creative.jpg",
    title: "Creative-First Thinking",
    desc: "Scroll-stopping visuals and messaging crafted for your brand voice.",
    badgeShape: "rounded-full",
    iconAnim: { rotate: [0, 4, -4, 0], scale: [1, 1.04, 1] },
  },
  {
    image: "/images/about-data.jpg",
    title: "Data-Backed Decisions",
    desc: "Every rupee of ad spend is tracked, analyzed, and optimized.",
    badgeShape: "rounded-2xl",
    iconAnim: { y: [0, -3, 0] },
  },
  {
    image: "/images/about-care.jpg",
    title: "Dedicated Account Care",
    desc: "Direct communication with our Coimbatore team—no bots or delays.",
    badgeShape: "rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md",
    iconAnim: { rotate: [0, -3, 3, 0] },
  },
  {
    image: "/images/about-roi.jpg",
    title: "ROI-Focused Execution",
    desc: "Campaigns built around real enquiries, leads, and business growth.",
    badgeShape: "rounded-tr-2xl rounded-bl-2xl rounded-tl-md rounded-br-md",
    iconAnim: { y: [0, -3, 0], scale: [1, 1.04, 1] },
  },
];

const approach = [
  {
    num: "01",
    title: "Discover",
    text: "Know your brand, audience and goals.",
    image: "/images/catalog-target.jpg",
    waveColor: "bg-[#6D1221]",
  },
  {
    num: "02",
    title: "Strategize",
    text: "Create the right marketing roadmap.",
    image: "/images/approach-strategize.jpg",
    waveColor: "bg-[#D3A87C]",
  },
  {
    num: "03",
    title: "Launch",
    text: "Execute campaigns that connect.",
    image: "/images/feature-growth.jpg",
    waveColor: "bg-[#6D1221]",
  },
  {
    num: "04",
    title: "Grow",
    text: "Analyze, optimize and improve.",
    image: "/images/about-roi.jpg",
    waveColor: "bg-[#D3A87C]",
  },
];

const industries = [
  {
    icon: ShoppingCart,
    name: "Retail & Textiles",
    image: "/images/sector-retail.jpg",
  },
  {
    icon: HeartPulse,
    name: "Healthcare & Clinics",
    image: "/images/sector-healthcare.jpg",
  },
  {
    icon: GraduationCap,
    name: "Education & Coaching",
    image: "/images/sector-education.jpg",
  },
  {
    icon: HomeIcon,
    name: "Real Estate",
    image: "/images/sector-realestate.jpg",
  },
  {
    icon: Utensils,
    name: "Restaurants & Cafes",
    image: "/images/sector-restaurant.jpg",
  },
  {
    icon: Store,
    name: "Local Services",
    image: "/images/sector-services.jpg",
  },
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
          <div className="relative flex flex-col overflow-hidden rounded-[1.75rem] bg-[#4D0B17] shadow-xl sm:rounded-[2rem] lg:block lg:min-h-[420px]">
            {/* Right 3D keychain visual (appears below text on mobile) */}
            <div className="order-2 relative flex h-64 w-full items-center justify-center bg-gradient-to-br from-[#FDF8F2] via-[#F7E8D4] to-[#EED5B7] p-5 sm:h-72 lg:order-none lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[50%] lg:p-6 lg:pl-20">
              <motion.img
                animate={{ rotate: [-2.5, 2.5, -2.5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "top center" }}
                src="/images/about-hero-keychain.png"
                alt="SIRI Digital Marketing Services Keychain"
                className="h-full max-h-[220px] w-auto object-contain drop-shadow-[0_20px_30px_rgba(109,18,33,0.22)] sm:max-h-[260px] lg:max-h-[360px]"
              />
            </div>

            {/* Deep burgundy curved wave overlay on left */}
            <div className="order-1 relative z-10 flex flex-col justify-center bg-gradient-to-br from-[#7A1829] via-[#6D1221] to-[#4A0B16] px-6 py-8 text-center text-white sm:px-8 sm:py-10 lg:order-none lg:min-h-[420px] lg:w-[62%] lg:px-12 lg:py-14 lg:text-left lg:[clip-path:polygon(0_0,100%_0,84%_100%,0_100%)]">
              <div className="mb-3 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#E8B86D] lg:mb-4 lg:justify-start">
                <span>About SIRI</span>
                <span className="h-[1px] w-12 bg-[#E8B86D]/60 sm:w-16" />
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-md font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:mx-0 lg:text-[2.75rem]"
              >
                Your Trusted
                <br />
                Digital Marketing
                <br />
                Partner
              </motion.h1>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/85 sm:mt-4 sm:text-base lg:mx-0">
                We help businesses grow online with innovative strategies,
                creative solutions and measurable results.
              </p>
              <div className="mt-6 flex justify-center lg:mt-7 lg:justify-start">
                <Button to="/catalog" variant="gold">
                  Our Services
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Mission, Vision & Why Choose Us */}
      <section className="mx-auto max-w-[1520px] px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="grid items-center gap-5 sm:gap-6 lg:grid-cols-[1fr_1fr_1.05fr] lg:gap-8">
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
      <section className="border-y border-[#EFE4D6] bg-[#F8EFE4]/70 py-10 sm:py-14">
        <div className="mx-auto grid max-w-[1520px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <div className="mb-2 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C] lg:justify-start">
              <span>Who We Are</span>
              <span className="h-[1px] w-14 bg-[#C89B7B]" />
            </div>
            <h2 className="font-display text-2xl font-extrabold leading-tight text-[#1C1917] sm:text-3xl lg:text-4xl">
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
            {values.map(({ image, title, desc, badgeShape, iconAnim }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-[#EFE4D6] bg-white p-5 shadow-sm transition-shadow duration-300 hover:border-[#E8B86D] hover:shadow-[0_14px_30px_-12px_rgba(109,18,33,0.16)]"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#6D1221] to-[#E8B86D] transition-transform duration-300 group-hover:scale-x-100" />
                <motion.div
                  animate={iconAnim}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.25,
                  }}
                  className={`mb-3.5 h-14 w-14 overflow-hidden border border-[#EFE4D6] bg-white shadow-sm transition duration-300 group-hover:scale-105 group-hover:border-[#E8B86D] ${badgeShape}`}
                >
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <h3 className="font-display text-base font-bold text-[#1C1917]">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-[#57534E]">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our Approach (4-Step Connected Process) */}
      <section className="relative overflow-hidden bg-[#FDF8F2] py-16">
        {/* Subtle decorative background accents */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -bottom-16 -left-16 h-40 w-56 rounded-tr-[100px] bg-[#6D1221]/90" />
          <svg
            className="absolute left-6 top-16 h-20 w-20 text-[#C89B7B]/40"
            viewBox="0 0 80 80"
            fill="currentColor"
            aria-hidden="true"
          >
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 5 }).map((__, c) => (
                <circle key={`${r}-${c}`} cx={8 + c * 15} cy={8 + r * 15} r="2" />
              ))
            )}
          </svg>
          <svg
            className="absolute right-10 top-8 h-32 w-40 text-[#E5C9A8]/45"
            viewBox="0 0 120 90"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="14" y="62" width="14" height="24" rx="2" />
            <rect x="38" y="48" width="14" height="38" rx="2" />
            <rect x="62" y="34" width="14" height="52" rx="2" />
            <rect x="86" y="18" width="14" height="68" rx="2" />
            <path
              d="M12 50 C45 45, 72 30, 102 8"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-[1520px] px-4 sm:px-6">
          {/* Centered header */}
          <div className="text-center">
            <div className="mb-3 flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[.22em] text-[#9A5B3C]">
              <span className="h-[1px] w-16 bg-[#C89B7B]" />
              <span>Our Approach</span>
              <span className="h-[1px] w-16 bg-[#C89B7B]" />
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl lg:text-[2.75rem]">
              A Smarter Strategy.
              <br />
              A Stronger{" "}
              <span className="italic text-[#6D1221]">Digital Presence.</span>
            </h2>
            <p className="mt-3 text-sm text-[#57534E] sm:text-base">
              Four simple steps to take your brand from visibility to growth.
            </p>
          </div>

          {/* 4 connected step cards */}
          <div className="relative mx-auto mt-9 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {/* Horizontal connector line on desktop */}
            <div className="pointer-events-none absolute left-[12%] right-[12%] top-1/2 hidden h-[1px] -translate-y-1/2 bg-[#D6BEA8] lg:block" />

            {approach.map(({ num, title, text, image, waveColor }, index) => (
              <div key={num} className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#EFE4D6] bg-[#FFFDF9] p-5 shadow-[0_12px_28px_-14px_rgba(109,18,33,0.12)] transition-shadow duration-300 hover:border-[#6D1221]/30 hover:shadow-[0_18px_36px_-12px_rgba(109,18,33,0.2)]"
                >
                  {/* Decorative corner wave */}
                  <div
                    className={`pointer-events-none absolute -bottom-6 -right-6 h-16 w-24 rounded-tl-[52px] opacity-90 transition-transform duration-300 group-hover:scale-110 ${waveColor}`}
                  />

                  <div>
                    <div className="flex items-start justify-between">
                      <div className="h-14 w-14 overflow-hidden rounded-full border border-[#EFE4D6] bg-white shadow-sm transition duration-300 group-hover:scale-105 group-hover:border-[#E8B86D]">
                        <img
                          src={image}
                          alt={title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="text-right">
                        <span className="font-display text-2xl font-extrabold text-[#6D1221]">
                          {num}
                        </span>
                        <div className="mt-1 h-[1px] w-9 bg-[#D6BEA8]" />
                      </div>
                    </div>

                    <h3 className="mt-3.5 font-display text-lg font-bold text-[#1C1917]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#57534E]">
                      {text}
                    </p>
                  </div>

                  <div className="relative z-10 mt-4">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#6D1221] text-white shadow-sm transition group-hover:translate-x-1">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </motion.div>

                {/* Connector arrow badge between cards on desktop */}
                {index < approach.length - 1 && (
                  <span className="pointer-events-none absolute -right-4 top-1/2 z-20 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-[#6D1221] text-white shadow-md lg:grid">
                    <ChevronRight size={14} />
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Bottom step flow */}
          <div className="mt-10 flex items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-[.22em] text-[#6D1221]">
            <span className="hidden h-[1px] w-24 bg-[#C89B7B] sm:block" />
            <span className="flex flex-wrap items-center justify-center gap-2.5">
              <span>Discover</span>
              <span>→</span>
              <span>Strategize</span>
              <span>→</span>
              <span>Launch</span>
              <span>→</span>
              <span>Grow</span>
            </span>
            <span className="hidden h-[1px] w-24 bg-[#C89B7B] sm:block" />
          </div>
        </div>
      </section>

      {/* Section 4: Industries We Serve + CTA */}
      <section className="mx-auto max-w-[1520px] px-4 pb-6 sm:px-6 lg:pb-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#EFE4D6] bg-[#FFFDF9] p-5 shadow-sm sm:p-7 lg:p-10">
          {/* Subtle decorative corner wave & dots */}
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-44 rounded-tr-[80px] bg-[#6D1221]/90" />
          <svg
            className="pointer-events-none absolute bottom-3 right-6 h-12 w-16 text-[#C89B7B]/40"
            viewBox="0 0 64 48"
            fill="currentColor"
            aria-hidden="true"
          >
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 4 }).map((__, c) => (
                <circle key={`${r}-${c}`} cx={8 + c * 15} cy={8 + r * 15} r="2" />
              ))
            )}
          </svg>

          <div className="relative flex flex-col items-center justify-between gap-4 text-center lg:flex-row lg:items-center lg:gap-6 lg:text-left">
            <div>
              <div className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C] lg:justify-start">
                <span className="h-[1px] w-6 bg-[#6D1221]" />
                <span>Industries We Serve</span>
                <span className="hidden h-[1px] w-24 bg-[#D6BEA8] sm:block" />
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#1C1917] sm:text-3xl lg:text-4xl">
                Tailored Strategies Across Sectors
              </h2>
            </div>
            <Button to="/contact" className="shrink-0">
              Partner With Us
            </Button>
          </div>

          <div className="relative mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {industries.map(({ icon: Icon, name, image }, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#E7D8C6] bg-gradient-to-b from-[#FFFDF9] to-[#F7ECE0] pt-6 text-center shadow-sm transition-shadow duration-300 hover:border-[#6D1221]/35 hover:shadow-[0_14px_28px_-12px_rgba(109,18,33,0.16)]"
              >
                {/* Soft peach top-right curve */}
                <div className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full bg-[#EED5B7]/40" />

                <div className="relative z-10 flex flex-col items-center px-3">
                  <div className="mb-3.5 grid h-14 w-14 place-items-center rounded-full border border-[#E7D8C6] bg-[#FBF2E7] text-[#6D1221] shadow-xs transition duration-300 group-hover:scale-105 group-hover:bg-[#6D1221] group-hover:text-white">
                    <Icon size={23} />
                  </div>
                  <h3 className="font-display text-sm font-bold leading-snug text-[#1C1917]">
                    {name}
                  </h3>
                  <span className="mt-2.5 h-[1.5px] w-8 bg-[#6D1221]/55" />
                </div>

                <div className="relative mt-4 h-28 w-full overflow-hidden bg-[#F7ECE0]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-4 bg-gradient-to-b from-[#FAF0E4] to-transparent" />
                  <img
                    src={image}
                    alt={name}
                    className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
