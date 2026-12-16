import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { animate, motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BarChart3,
  Clock,
  ShieldCheck,
} from "lucide-react";
import HeroSection from "../components/sections/HeroSection";
import ServiceCard from "../components/common/ServiceCard";
import Button from "../components/common/Button";
import { services } from "../data/siteData";

const highlights = [
  {
    image: "/images/feature-social.jpg",
    label: "Social Media Marketing",
    desc: "Engaging Instagram & Facebook campaigns that convert.",
  },
  {
    image: "/images/feature-seo.jpg",
    label: "Search Engine Optimization",
    desc: "Get discovered by customers actively searching for you.",
  },
  {
    image: "/images/feature-web.jpg",
    label: "Website Development",
    desc: "Fast, mobile-first websites built to drive enquiries.",
  },
  {
    image: "/images/feature-growth.jpg",
    label: "Brand Growth",
    desc: "Consistent creative strategy that scales your reach.",
  },
];

const metrics = [
  {
    icon: BarChart3,
    target: 250,
    suffix: "+",
    decimals: 0,
    label: "Campaigns Managed",
    cardInitial: { opacity: 0, y: 28 },
    cardHover: { y: -6, rotate: -1 },
    iconAnim: { scale: [1, 1.14, 1] },
    iconTransition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
  },
  {
    icon: Award,
    target: 3.5,
    suffix: "x",
    decimals: 1,
    label: "Average ROAS Focus",
    cardInitial: { opacity: 0, scale: 0.85 },
    cardHover: { y: -6, scale: 1.03 },
    iconAnim: { rotate: [-8, 8, -8] },
    iconTransition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
  },
  {
    icon: ShieldCheck,
    target: 100,
    suffix: "%",
    decimals: 0,
    label: "Transparent Reporting",
    cardInitial: { opacity: 0, x: 24 },
    cardHover: { y: -6, rotate: 1 },
    iconAnim: { y: [0, -3, 0] },
    iconTransition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
    pulseRing: true,
  },
  {
    icon: Clock,
    target: 24,
    suffix: "/7",
    decimals: 0,
    label: "Dedicated Support",
    cardInitial: { opacity: 0, y: -24 },
    cardHover: { y: -6, scale: 1.03 },
    iconAnim: { rotate: 360 },
    iconTransition: { duration: 10, repeat: Infinity, ease: "linear" },
  },
];

function AnimatedMetricValue({ target, suffix, decimals }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

const steps = [
  {
    num: "01",
    title: "Discover & Audit",
    text: "We study your business, competitors, and target customers in detail.",
  },
  {
    num: "02",
    title: "Strategize & Launch",
    text: "We craft compelling ad creatives, landing pages, and targeted campaigns.",
  },
  {
    num: "03",
    title: "Optimize & Scale",
    text: "We track real-time performance and scale what brings the best ROI.",
  },
];

export default function Home() {
  const featuredServices = services.slice(0, 3);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <Helmet>
        <title>SIRI Digital Marketing Agency | Coimbatore</title>
        <meta
          name="description"
          content="Grow your business with Instagram Ads, Facebook Ads, YouTube Ads, Google Ads and website creation from SIRI, Coimbatore."
        />
      </Helmet>

      <HeroSection />

      {/* Section 1: 4-column feature strip */}
      <section className="mx-auto max-w-[1520px] px-4 pb-10 pt-1 sm:px-6">
        <div className="grid divide-y divide-[#E7D8C6] overflow-hidden rounded-2xl border border-[#EFE4D6] bg-[#F8EFE4]/95 shadow-[0_10px_30px_-12px_rgba(109,18,33,0.1)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {highlights.map(({ image, label, desc }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -2 }}
              className="group flex items-center gap-3.5 px-5 py-4 transition-colors duration-300 hover:bg-white/80"
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.35,
                }}
                className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#E7D8C6] bg-[#F8EFE4] shadow-sm transition duration-300 group-hover:scale-105 group-hover:shadow-md"
              >
                <img
                  src={image}
                  alt={label}
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold leading-snug text-[#1C1917]">
                  {label}
                </p>
                <p className="mt-0.5 text-[11px] leading-4 text-[#57534E]">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 2: Featured Services */}
      <section className="mx-auto max-w-[1520px] px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
              <span>What We Do</span>
              <span className="h-[1px] w-14 bg-[#C89B7B]" />
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1917] sm:text-4xl">
              Digital Solutions Built for Real Growth
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#6D1221] transition hover:translate-x-0.5 hover:text-[#530D19]"
          >
            View All Services <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* Section 3: Agency Impact & Metrics */}
      <section className="border-y border-[#D4972C]/35 bg-gradient-to-br from-[#F7DDA0] via-[#ECC06B] to-[#DEAA48] py-10 sm:py-14">
        <div className="mx-auto max-w-[1520px] px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-10">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="text-center lg:text-left"
            >
              <div className="mb-2 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#6D1221] lg:justify-start">
                <span>Why SIRI</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="h-[1px] w-14 origin-left bg-[#6D1221]/50"
                />
              </div>
              <h2 className="font-display text-2xl font-extrabold leading-tight text-[#2D080F] sm:text-3xl lg:text-4xl">
                Results You Can Measure, Creative You Can Trust
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-6 text-[#3E131A]/90 sm:mt-4 sm:text-base lg:mx-0">
                Based in Gandhipuram, Coimbatore, we combine local market
                insights with modern performance marketing to help growing
                businesses turn attention into loyal customers.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {metrics.map(
                (
                  {
                    icon: Icon,
                    target,
                    suffix,
                    decimals,
                    label,
                    cardHover,
                    iconAnim,
                    iconTransition,
                    pulseRing,
                  },
                  index
                ) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      opacity: { duration: 0.45, delay: index * 0.1 },
                      y: {
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3,
                      },
                    }}
                    whileHover={cardHover}
                    className="group relative overflow-hidden rounded-2xl border border-[#FFF3D1]/75 bg-gradient-to-b from-[#FFF7E2] to-[#F7DE9C] p-5 text-center shadow-[0_12px_28px_-12px_rgba(109,18,33,0.22)] transition-shadow duration-300 hover:border-[#6D1221]/45 hover:shadow-[0_18px_38px_-12px_rgba(109,18,33,0.3)]"
                  >
                    {/* Continuous diagonal shine sweep */}
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: ["-130%", "230%"] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        repeatDelay: 2.2,
                        delay: index * 0.35,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/65 to-transparent"
                    />

                    {/* Top running gradient bar */}
                    <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#6D1221] via-[#D4972C] to-[#6D1221] opacity-85 transition-opacity group-hover:opacity-100" />

                    <div className="relative mx-auto mb-3 grid h-11 w-11 place-items-center rounded-full bg-[#6D1221] text-[#F5CF74] shadow-sm">
                      {pulseRing && (
                        <motion.span
                          animate={{ scale: [1, 1.45], opacity: [0.45, 0] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                          className="absolute inset-0 rounded-full border border-[#6D1221]"
                        />
                      )}
                      <motion.div animate={iconAnim} transition={iconTransition}>
                        <Icon size={20} />
                      </motion.div>
                    </div>
                    <p className="relative font-accent text-2xl font-bold text-[#6D1221]">
                      <AnimatedMetricValue
                        target={target}
                        suffix={suffix}
                        decimals={decimals}
                      />
                    </p>
                    <p className="relative mt-1 text-xs font-semibold text-[#3E131A]">
                      {label}
                    </p>
                  </motion.div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How We Work + CTA Banner */}
      <section className="mx-auto max-w-[1520px] px-4 pb-6 pt-12 sm:px-6 lg:pb-8 lg:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
            Simple Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
            How We Grow Your Brand
          </h2>
        </motion.div>

        <div className="mt-6 grid items-center gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-[0.95fr_1.45fr]">
          {/* Businessman walking the GROWTH path */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="relative mx-auto flex w-full max-w-[260px] items-center justify-center sm:max-w-[360px] lg:max-w-[460px]"
          >
            <div className="pointer-events-none absolute inset-x-8 bottom-6 h-24 rounded-full bg-[#6D1221]/15 blur-2xl" />
            <motion.img
              animate={{ y: [0, -7, 0], scale: [1, 1.015, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              src="/images/growth-walk.png"
              alt="Businessman walking forward on the path to growth"
              className="relative z-10 h-auto max-h-[260px] w-full object-contain drop-shadow-[0_18px_28px_rgba(109,18,33,0.18)] sm:max-h-[360px] lg:max-h-[460px]"
            />
          </motion.div>

          {/* 3 ascending staircase steps */}
          <div className="grid items-end gap-5 md:grid-cols-3">
            {steps.map((step, index) => {
              const isClimbing = activeStep === index;
              const stairOffsets = [
                "md:mb-0",
                "md:mb-8",
                "md:mb-16",
              ];

              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.12 }}
                  whileHover={{ y: -5 }}
                  onMouseEnter={() => setActiveStep(index)}
                  className={`group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 ${
                    stairOffsets[index]
                  } ${
                    isClimbing
                      ? "border-[#6D1221] shadow-[0_18px_36px_-12px_rgba(109,18,33,0.25)] ring-2 ring-[#E8B86D]/50"
                      : "border-[#EFE4D6] hover:border-[#6D1221]/40"
                  }`}
                >
                  {/* Animated climbing step highlight bar */}
                  <span
                    className={`absolute inset-x-0 top-0 h-1.5 transition-all duration-300 ${
                      isClimbing
                        ? "bg-gradient-to-r from-[#6D1221] via-[#E8B86D] to-[#6D1221]"
                        : "bg-[#EFE4D6]"
                    }`}
                  />

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-accent text-3xl font-bold text-[#D99B38]">
                      {step.num}
                    </span>

                    {/* Small climbing person indicator on active step */}
                    {isClimbing ? (
                      <motion.span
                        layoutId="climbingManBadge"
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 22,
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#6D1221] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-3.5 w-3.5 text-[#E8B86D]"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <circle cx="13" cy="4.5" r="2" />
                          <path d="M13.5 8.5l-2.5 3 2 2.5v5h-2v-4l-2-2.5-2.5 3.5-1.6-1.2 3.2-4.5c.3-.4.8-.8 1.3-.8h2.6l2.5 2.5 2-2 1.4 1.4-2.4 2.1z" />
                        </svg>
                        Step {index + 1}
                      </motion.span>
                    ) : (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#6D1221]/20" />
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#1C1917]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#57534E]">
                    {step.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative mt-8 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-[#F3CF7A] via-[#E5B356] to-[#D4972C] p-6 text-center text-[#2D080F] shadow-[0_18px_40px_-14px_rgba(212,151,44,0.45)] sm:mt-10 sm:p-8 md:flex-row md:items-center md:text-left lg:p-10"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#6D1221]/15" />
          <div className="pointer-events-none absolute -bottom-16 right-28 h-36 w-36 rounded-full bg-white/25 blur-2xl" />
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#6D1221]">
              Ready to Scale?
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-[#2D080F] sm:text-3xl">
              Let’s Build Your Next Winning Campaign
            </h3>
            <p className="mt-2 max-w-xl text-sm font-medium text-[#3E131A]/85">
              Talk to our Coimbatore team today for a tailored digital marketing
              or website plan.
            </p>
          </div>
          <Button to="/contact" variant="primary" className="relative z-10 shrink-0 shadow-md">
            Get Started
          </Button>
        </motion.div>
      </section>
    </>
  );
}
