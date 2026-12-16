import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, HelpCircle, Target, X } from "lucide-react";
import Button from "../components/common/Button";
import ServiceCard from "../components/common/ServiceCard";
import { services } from "../data/siteData";

const EASE = [0.22, 1, 0.36, 1];

const HEADING = "Comprehensive\nDigital Marketing Services";

const platforms = [
  "Instagram Ads",
  "Facebook Ads",
  "YouTube Ads",
  "Google Ads",
  "Website Creation",
];

const packages = [
  {
    name: "Starter Growth",
    subtitle: "Ideal for local businesses starting out",
    featured: false,
    items: [
      "1 Primary Ad Platform (Instagram or Facebook)",
      "Audience & Location Targeting",
      "Monthly Performance Summary",
      "WhatsApp Enquiry Setup",
    ],
  },
  {
    name: "Business Accelerator",
    subtitle: "Best for consistent leads & brand reach",
    featured: true,
    items: [
      "Multi-Channel Ads (Meta + Google Ads)",
      "Creative Ad Copy & Visual Direction",
      "Bi-Weekly Optimization & Reporting",
      "Conversion & Lead Tracking",
    ],
  },
  {
    name: "Full Digital Suite",
    subtitle: "Complete online presence + paid growth",
    featured: false,
    items: [
      "Custom Responsive Website Creation",
      "Instagram, Facebook, YouTube & Google Ads",
      "Dedicated Account Support",
      "End-to-End Funnel Strategy",
    ],
  },
];

// Each plan gets its own accent color. Index 1 is the featured plan.
const planThemes = [
  {
    text: "text-[#4F7A5A]",
    check: "text-[#4F7A5A]",
    bar: "from-[#4F7A5A] to-[#9DC08B]",
    hover:
      "hover:border-[#4F7A5A]/50 hover:shadow-[0_22px_44px_-14px_rgba(79,122,90,0.28)]",
  },
  {
    // Featured plan: maroon with gold accents
    text: "text-[#E8B86D]",
    check: "text-[#E8B86D]",
    bar: "from-[#E8B86D] to-[#F5D9A8]",
    hover: "",
  },
  {
    text: "text-[#B3324A]",
    check: "text-[#B3324A]",
    bar: "from-[#B3324A] to-[#E8B86D]",
    hover:
      "hover:border-[#B3324A]/50 hover:shadow-[0_22px_44px_-14px_rgba(179,50,74,0.25)]",
  },
];

const faqs = [
  {
    q: "How soon can my ad campaigns go live?",
    a: "Once we finalize your goals and creatives, most Instagram, Facebook, and Google Ad campaigns go live within 2–4 business days.",
  },
  {
    q: "Is ad spend separate from agency management?",
    a: "Yes. Your ad budget goes directly to the ad platforms (Meta, Google, YouTube) with complete transparency on every rupee spent.",
  },
  {
    q: "Can I combine Website Creation with Digital Ads?",
    a: "Absolutely. Pairing a fast, mobile-friendly website with Google or Meta Ads improves conversion rates and lowers lead costs.",
  },
  {
    q: "Do you work with businesses outside Coimbatore?",
    a: "Yes! While our office is in Gandhipuram, Coimbatore, we partner with businesses across Tamil Nadu and India.",
  },
];

// ---------- Shared variants ----------

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

const staggerParent = (gap = 0.1, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const chip = {
  hidden: { opacity: 0, y: 12, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
};

const slideInItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const listItem = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const faqItem = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

const priceReveal = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 18 },
  },
};

// Packages: each card arrives from a different direction
const packageFrom = (i) =>
  i === 0
    ? { opacity: 0, x: -60, rotate: -2 }
    : i === 2
    ? { opacity: 0, x: 60, rotate: 2 }
    : { opacity: 0, y: 50, scale: 0.94 };

// Formats a number as Indian rupees, e.g. 15000 -> "₹15,000"
const formatPrice = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

const heroImageFade = {
  WebkitMaskImage:
    "radial-gradient(ellipse at center, black 62%, transparent 100%)",
  maskImage: "radial-gradient(ellipse at center, black 62%, transparent 100%)",
};

// Types out `text` one character at a time.
// Returns the typed part and whether typing has finished.
function useTypewriter(text, { speed = 55, startDelay = 400, skip = false } = {}) {
  const [typed, setTyped] = useState(skip ? text : "");
  const [done, setDone] = useState(skip);

  useEffect(() => {
    if (skip) return;

    let index = 0;
    let timer;

    const step = () => {
      index += 1;
      setTyped(text.slice(0, index));
      if (index < text.length) {
        timer = setTimeout(step, speed);
      } else {
        setDone(true);
      }
    };

    const start = setTimeout(step, startDelay);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
    };
  }, [text, speed, startDelay, skip]);

  return { typed, done };
}

// Mobile-only bottom sheet that shows a service's included items.
// Desktop never opens it, because the Details button is hidden at sm and up.
function DetailsSheet({ service, onClose }) {
  return (
    <AnimatePresence>
      {service && (
        <motion.div
          key="details-backdrop"
          className="fixed inset-0 z-50 flex items-end bg-black/40 sm:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${service.title} details`}
            className="w-full rounded-t-2xl bg-white px-5 pb-6 pt-3 shadow-2xl"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#E3CDB5]" />

            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[8px] font-bold uppercase tracking-wider text-[#9A5B3C]">
                  {service.category}
                </p>
                <h4 className="font-display text-sm font-bold text-[#1C1917]">
                  {service.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F5EDE3] text-[#6D1221]"
              >
                <X size={14} />
              </button>
            </div>

            <ul className="mt-4 space-y-2">
              {service.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2 text-[11px] font-medium leading-4 text-[#1C1917]"
                >
                  <Check size={12} className="mt-0.5 shrink-0 text-[#6D1221]" />
                  {detail}
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <Button
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="primary"
                className="w-full whitespace-nowrap text-xs"
              >
                Get Pricing
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Catalog() {
  const reduceMotion = useReducedMotion();
  const { typed, done } = useTypewriter(HEADING, { skip: reduceMotion });

  // Service whose details sheet is open on mobile (null = closed)
  const [detailService, setDetailService] = useState(null);

  // Lock page scroll while the sheet is open, and close it with the Escape key
  useEffect(() => {
    if (!detailService) return undefined;

    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setDetailService(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [detailService]);

  // Split the typed text into the two heading lines
  const typedLines = typed.split("\n");
  const [line1, line2] = HEADING.split("\n");

  return (
    <>
      <Helmet>
        <title>Our Services | SIRI Digital Marketing Agency</title>
        <meta
          name="description"
          content="Explore Instagram Ads, Facebook Ads, YouTube Ads, Google Ads and website creation services from SIRI."
        />
      </Helmet>

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-[#FDF8F2] pb-8 pt-6 sm:pb-10 sm:pt-8 lg:pb-10 lg:pt-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(#E3CDB5 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-16 h-56 w-56 rounded-full bg-[#F5E4D0]/80 blur-3xl sm:h-80 sm:w-80"
          animate={reduceMotion ? {} : { x: [0, -24, 0], y: [0, 18, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#6D1221]/10 blur-3xl"
          animate={reduceMotion ? {} : { x: [0, 20, 0], y: [0, -14, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative mx-auto grid max-w-[1520px] items-center gap-8 px-5 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-4">
          {/* Text column */}
          <motion.div variants={staggerParent(0.12)} initial="hidden" animate="show">
            <motion.div
              variants={fadeUp}
              className="mb-3 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.2em] text-[#9A5B3C] sm:mb-4 sm:gap-3 sm:text-sm"
            >
              <span>Our Services</span>
              <motion.span
                className="h-px w-8 origin-left bg-[#C89B7B] sm:w-16"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
              />
            </motion.div>

            {/* Heading: typing animation. The invisible copy reserves the final height so nothing shifts. */}
            <motion.h1
              variants={fadeUp}
              className="relative font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-[#1C1917] min-[400px]:text-[2rem] sm:text-5xl lg:text-[3.1rem] xl:text-[3.5rem]"
            >
              <span className="sr-only">{HEADING.replace("\n", " ")}</span>

              <span aria-hidden className="invisible block">
                <span className="block">{line1}</span>
                <span className="block">{line2}</span>
              </span>

              <span aria-hidden className="absolute inset-0 block">
                {typedLines.map((part, i) => (
                  <span key={i} className="block">
                    {part}
                    {!done && i === typedLines.length - 1 && (
                      <motion.span
                        className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-[#6D1221] align-middle"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}
                  </span>
                ))}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-2xl text-[13px] leading-5 text-[#44403C] sm:mt-4 sm:text-lg sm:leading-8 lg:text-xl"
            >
              From strategy to success — we offer a complete range of digital
              marketing services.
            </motion.p>

            <motion.ul
              variants={staggerParent(0.07, 0.3)}
              initial="hidden"
              animate="show"
              className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5"
            >
              {platforms.map((label) => (
                <motion.li
                  key={label}
                  variants={chip}
                  whileHover={reduceMotion ? {} : { y: -3 }}
                  className="rounded-full border border-[#EFE4D6] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#6D1221] shadow-sm transition-colors duration-300 hover:border-[#6D1221]/40 hover:bg-[#FBF3EA] sm:px-4 sm:py-2 sm:text-sm"
                >
                  {label}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="relative mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:mx-0 lg:ml-auto lg:mr-4 lg:max-w-[480px] xl:mr-8"
          >
            <motion.div
              whileHover={reduceMotion ? {} : { y: -6, rotate: 0.5 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative"
            >
              <img
                src="/images/catalog-target.png"
                alt="Targeted digital marketing growth illustration"
                className="mx-auto block h-auto max-h-[360px] w-full object-contain mix-blend-multiply sm:max-h-[400px] lg:max-h-[380px] xl:max-h-[420px]"
                style={heroImageFade}
                loading="eager"
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6, ease: EASE }}
              className="absolute bottom-2 -left-2 flex items-center gap-2 rounded-2xl border border-[#EFE4D6] bg-white px-3 py-2 shadow-lg sm:-left-6"
            >
              <motion.div
                animate={reduceMotion ? {} : { y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="grid h-8 w-8 place-items-center rounded-lg bg-[#6D1221] text-white"
              >
                <Target size={16} />
              </motion.div>
              <span className="pr-1 text-xs font-bold text-[#1C1917]">
                Targeted growth
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------- Section 1: Services Grid + Let's Grow Together ---------- */}
      <section className="mx-auto max-w-[1520px] px-4 pb-14 pt-4 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-4">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-3 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#7A1829] via-[#6D1221] to-[#4A0B16] p-5 text-white shadow-xl sm:p-7"
          >
            {!reduceMotion && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#E8B86D]/20 blur-3xl"
                animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
            )}

            <motion.div
              variants={staggerParent(0.12, 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="relative z-10"
            >
              <motion.h2
                variants={slideInItem}
                className="font-display text-xl font-bold leading-tight sm:text-2xl"
              >
                Let’s Grow
                <br />
                Together
              </motion.h2>
              <motion.p
                variants={slideInItem}
                className="mt-2 text-xs leading-5 text-white/85 sm:mt-3 sm:text-sm sm:leading-6"
              >
                Start your digital journey with us today.
              </motion.p>
            </motion.div>

            <motion.div
              variants={slideInItem}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="relative z-10 mt-6 sm:mt-8"
            >
              <Button to="/contact" variant="gold" className="px-4 py-2 text-[11px] sm:px-5 sm:py-2.5 sm:text-xs">
                Contact Us
              </Button>
            </motion.div>

            <svg
              className="pointer-events-none absolute bottom-3 right-3 h-20 w-24 text-[#E8B86D]/35"
              viewBox="0 0 100 80"
              fill="currentColor"
              aria-hidden="true"
            >
              {[
                { x: 12, y: 54, h: 22 },
                { x: 31, y: 42, h: 34 },
                { x: 50, y: 30, h: 46 },
                { x: 69, y: 16, h: 60 },
              ].map((bar, i) => (
                <motion.rect
                  key={bar.x}
                  x={bar.x}
                  y={bar.y}
                  width="11"
                  height={bar.h}
                  rx="2"
                  style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease: EASE }}
                />
              ))}
            </svg>
          </motion.div>
        </div>
      </section>

      {/* ---------- Section 2: What's Included + Pricing ---------- */}
      <section className="border-y border-[#EFE4D6] bg-[#F8EFE4]/70 py-14">
        <div className="mx-auto max-w-[1520px] px-4 sm:px-6">
          <motion.div
            className="mb-6 sm:mb-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            <div className="mb-2 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#9A5B3C] sm:text-xs">
              <span>Service Deliverables</span>
              <motion.span
                className="h-[1px] w-14 origin-left bg-[#C89B7B]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              />
            </div>
            <h2 className="font-display text-xl font-extrabold text-[#1C1917] sm:text-4xl">
              What’s Included &amp; Pricing
            </h2>
          </motion.div>

          {/* Two columns on every phone width, three on desktop */}
          <motion.div
            className="grid grid-cols-2 items-stretch gap-2 sm:gap-5 lg:grid-cols-3"
            variants={staggerParent(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {services.map((service) => {
              const Icon = service.icon;
              const hasPrice = Boolean(service.startingPrice);
              return (
                <motion.div
                  key={service.id}
                  variants={slideInItem}
                  whileHover={reduceMotion ? {} : { y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group flex min-w-0 flex-col rounded-xl border border-[#EFE4D6] bg-white p-2.5 shadow-sm transition-shadow duration-500 hover:border-[#6D1221]/35 hover:shadow-[0_18px_36px_-14px_rgba(109,18,33,0.18)] sm:rounded-2xl sm:p-6"
                >
                  {/* Icon and title: icon sits beside the title from 400px up, above it on smaller phones */}
                  <div className="flex min-w-0 flex-col items-start gap-1.5 min-[400px]:flex-row min-[400px]:items-center sm:gap-3">
                    <motion.div
                      whileHover={reduceMotion ? {} : { rotate: [0, -8, 8, 0], scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white sm:h-10 sm:w-10 sm:rounded-xl ${service.iconBg}`}
                    >
                      <Icon size={14} className="sm:hidden" />
                      <Icon size={19} className="hidden sm:block" />
                    </motion.div>
                    <div className="min-w-0">
                      <p className="text-[8px] font-bold uppercase leading-3 tracking-wider text-[#9A5B3C] sm:text-[10px]">
                        {service.category}
                      </p>
                      <h3 className="break-words font-display text-[12px] font-bold leading-tight text-[#1C1917] sm:text-base">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description clamped to two lines on phones */}
                  <p className="mt-2 line-clamp-2 text-[10px] leading-4 text-[#57534E] sm:mt-3 sm:line-clamp-none sm:text-xs sm:leading-5">
                    {service.description}
                  </p>

                  {/* Pricing block: compact on phones */}
                  <motion.div
                    variants={priceReveal}
                    className="mt-2 flex flex-col items-start gap-0.5 rounded-lg border border-[#EFE4D6] bg-[#FBF3EA] px-2.5 py-1.5 min-[360px]:flex-row min-[360px]:items-end min-[360px]:justify-between min-[360px]:gap-2 sm:mt-4 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3"
                  >
                    <div className="min-w-0">
                      <p className="whitespace-nowrap text-[8px] font-bold uppercase tracking-wider text-[#9A5B3C] sm:text-[10px]">
                        {hasPrice ? "Starting at" : "Pricing"}
                      </p>
                      <p className="whitespace-nowrap font-display text-sm font-extrabold leading-tight text-[#6D1221] sm:text-xl">
                        {hasPrice ? formatPrice(service.startingPrice) : "Custom quote"}
                      </p>
                    </div>
                    {hasPrice && service.priceUnit && (
                      <span className="whitespace-nowrap text-[9px] font-semibold text-[#57534E] min-[360px]:pb-0.5 sm:text-xs">
                        {service.priceUnit}
                      </span>
                    )}
                  </motion.div>

                  {/* Desktop: full list inline. Mobile: hidden, opened from the Details button. */}
                  <motion.ul
                    className="mt-4 hidden space-y-2 border-t border-[#EFE4D6] pt-4 sm:block"
                    variants={staggerParent(0.06, 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.4 }}
                  >
                    {service.details.map((detail) => (
                      <motion.li
                        key={detail}
                        variants={listItem}
                        className="flex items-center gap-2 text-xs font-medium leading-5 text-[#1C1917]"
                      >
                        <Check size={14} className="shrink-0 text-[#6D1221]" />
                        {detail}
                      </motion.li>
                    ))}
                  </motion.ul>

                  {/* Mobile only: opens the bottom sheet with the included items */}
                  <button
                    type="button"
                    onClick={() => setDetailService(service)}
                    className="mt-2 w-full rounded-lg border border-[#6D1221]/25 bg-white py-1.5 text-[11px] font-bold text-[#6D1221] transition-colors hover:bg-[#FBF3EA] sm:hidden"
                  >
                    View details
                  </button>

                  <div className="mt-auto pt-2.5 sm:pt-6">
                    <Button
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      variant="primary"
                      className="w-full whitespace-nowrap text-[11px] sm:text-xs"
                    >
                      Get Pricing
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ---------- Section 3: Growth Plans (multi-color, 2 columns on mobile) ---------- */}
      <section className="mx-auto max-w-[1520px] px-4 py-14 sm:px-6">
        <motion.div
          className="text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.p
            className="bg-gradient-to-r from-[#4F7A5A] via-[#6D1221] to-[#B3324A] bg-clip-text text-[10px] font-bold uppercase tracking-[.2em] text-transparent sm:text-xs"
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            Growth Plans
          </motion.p>

          <h2 className="mt-2 font-display text-xl font-extrabold text-[#1C1917] sm:text-4xl">
            Flexible Packages for{" "}
            <span className="bg-gradient-to-r from-[#6D1221] via-[#B3324A] to-[#E8B86D] bg-clip-text text-transparent">
              Every Stage
            </span>
          </h2>

          <motion.div
            className="mx-auto mt-4 h-[3px] w-24 origin-center rounded-full bg-gradient-to-r from-[#4F7A5A] via-[#6D1221] to-[#E8B86D]"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          />

          <p className="mx-auto mt-3 max-w-xl text-xs text-[#57534E] sm:mt-4 sm:text-sm">
            Choose a starting point and we’ll customize the scope to fit your
            goals and budget.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-2 items-stretch gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
          {packages.map((pkg, i) => {
            const isFeatured = pkg.featured;
            const theme = planThemes[i];

            return (
              <motion.div
                key={pkg.name}
                initial={packageFrom(i)}
                whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                whileHover={reduceMotion ? {} : { y: -8 }}
                /* Third plan spans both columns on mobile so the grid stays balanced */
                className={`relative ${i === 2 ? "col-span-2 lg:col-span-1" : ""}`}
              >
                {isFeatured && !reduceMotion && (
                  <motion.div
                    aria-hidden
                    className="absolute -inset-2 rounded-[2rem] bg-[#E8B86D]/30 blur-2xl"
                    animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.98, 1.02, 0.98] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}

                <div
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-4 transition-shadow duration-500 sm:rounded-3xl sm:p-7 ${
                    isFeatured
                      ? "bg-gradient-to-br from-[#7A1829] via-[#6D1221] to-[#4A0B16] text-white shadow-xl hover:shadow-2xl"
                      : `border border-[#EFE4D6] bg-white text-[#1C1917] shadow-sm ${theme.hover}`
                  }`}
                >
                  {!isFeatured && (
                    <div
                      aria-hidden
                      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r sm:h-1.5 ${theme.bar}`}
                    />
                  )}

                  {isFeatured && !reduceMotion && (
                    <motion.div
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent"
                      animate={{ x: ["0%", "320%"] }}
                      transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
                    />
                  )}

                  <div className="relative">
                    {isFeatured && (
                      <motion.span
                        className="mb-2 inline-block rounded-full bg-gradient-to-r from-[#E8B86D] to-[#F5D9A8] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#2D080F] sm:mb-3 sm:px-3 sm:py-1 sm:text-[10px]"
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 15 }}
                      >
                        Most Popular
                      </motion.span>
                    )}

                    <h3
                      className={`font-display text-sm font-bold leading-tight sm:text-2xl ${
                        isFeatured ? "" : theme.text
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`mt-1 text-[10px] leading-4 sm:mt-1.5 sm:text-xs ${
                        isFeatured ? "text-white/80" : "text-[#57534E]"
                      }`}
                    >
                      {pkg.subtitle}
                    </p>

                    <motion.ul
                      className="mt-4 space-y-2 sm:mt-6 sm:space-y-3"
                      variants={staggerParent(0.06, 0.35)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.3 }}
                    >
                      {pkg.items.map((item) => (
                        <motion.li
                          key={item}
                          variants={listItem}
                          className="flex items-start gap-1.5 text-[10px] leading-4 sm:gap-2.5 sm:text-sm sm:leading-5"
                        >
                          <Check
                            size={14}
                            className={`mt-0.5 shrink-0 sm:h-4 sm:w-4 ${
                              isFeatured ? "text-[#E8B86D]" : theme.check
                            }`}
                          />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>

                  <div className="relative mt-5 sm:mt-8">
                    <Button
                      to={`/contact?service=${encodeURIComponent(pkg.name)}`}
                      variant={isFeatured ? "gold" : "primary"}
                      className="w-full text-[11px] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] sm:text-xs"
                    >
                      Enquire Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

<<<<<<< HEAD
      {/* Section 4: Frequently Asked Questions */}
      <section className="mx-auto max-w-[1520px] px-4 pb-6 sm:px-6 lg:pb-8">
        <div className="rounded-3xl border border-[#EFE4D6] bg-white p-7 shadow-sm lg:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
=======
      {/* ---------- Section 4: FAQ ---------- */}
      <section className="mx-auto max-w-[1520px] px-4 pb-16 sm:px-6">
        <motion.div
          className="rounded-2xl border border-[#EFE4D6] bg-white p-5 shadow-sm sm:rounded-3xl sm:p-7 lg:p-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <motion.div
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
>>>>>>> 154eb01 (Update by Deepak)
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9A5B3C] sm:text-xs">
                Common Questions
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-[#1C1917] sm:mt-1.5 sm:text-3xl">
                Frequently Asked Questions
              </h2>
            </div>
            <Button to="/contact" variant="outline" className="text-xs sm:text-sm">
              Ask a Question
            </Button>
          </motion.div>

          <motion.div
            className="mt-6 grid gap-3 sm:mt-8 sm:gap-5 md:grid-cols-2"
            variants={staggerParent(0.1, 0.15)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {faqs.map((faq) => (
              <motion.div
                key={faq.q}
                variants={faqItem}
                whileHover={reduceMotion ? {} : { y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group rounded-xl border border-[#EFE4D6] bg-[#FDF8F2] p-4 transition-colors duration-500 hover:border-[#6D1221]/35 hover:bg-white sm:rounded-2xl sm:p-5"
              >
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <motion.div
                    whileHover={reduceMotion ? {} : { rotate: 360 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="mt-0.5 shrink-0"
                  >
                    <HelpCircle size={15} className="text-[#6D1221] sm:size-[18px]" />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-[13px] font-bold leading-snug text-[#1C1917] sm:text-sm">
                      {faq.q}
                    </h3>
                    <p className="mt-1 text-[11px] leading-5 text-[#57534E] sm:mt-1.5 sm:text-xs">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Mobile details sheet (rendered once, opened from any card) */}
      <DetailsSheet service={detailService} onClose={() => setDetailService(null)} />
    </>
  );
}