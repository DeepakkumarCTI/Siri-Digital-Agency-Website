import { motion } from "framer-motion";
import Button from "../common/Button";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#FDF8F2] pb-8 pt-6 sm:pb-12 sm:pt-8 lg:min-h-[550px] lg:pb-16 lg:pt-10">
      {/* Warm peach/beige organic background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-28 -top-24 h-[580px] w-[580px] rounded-full bg-[#F5E4D0]/70 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-56 w-80 rounded-tl-[140px] bg-[#6D1221]/90 opacity-90 lg:h-72 lg:w-[440px]" />
        {/* Subtle dot grid top-right */}
        <svg
          className="absolute right-6 top-6 h-24 w-24 text-[#D6B89C]/45"
          viewBox="0 0 80 80"
          fill="currentColor"
          aria-hidden="true"
        >
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 5 }).map((__, c) => (
              <circle key={`${r}-${c}`} cx={8 + c * 16} cy={8 + r * 16} r="2" />
            ))
          )}
        </svg>
      </div>

      <div className="relative mx-auto grid w-full max-w-[1520px] items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-3 flex items-center justify-center gap-2.5 text-[11px] font-bold uppercase tracking-[.2em] text-[#9A5B3C] sm:mb-5 sm:gap-3 sm:text-sm"
          >
            <span className="h-[1px] w-8 bg-[#C89B7B] sm:w-14" />
            <span>Grow Your Business Online</span>
            <span className="h-[1px] w-8 bg-[#C89B7B] sm:w-14" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-[clamp(2.25rem,5.8vw,4.9rem)] font-extrabold leading-[1.08] tracking-tight text-[#1C1917]"
          >
            Digital Marketing
            <br />
            Agency
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mx-auto mt-4 max-w-lg text-base leading-7 text-[#44403C] sm:mt-6 sm:text-xl sm:leading-8"
          >
            Your Growth Partner for Smart Digital Strategies and Real Results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-9 sm:gap-4"
          >
            <Button to="/contact" className="px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base">
              Get Started
            </Button>
            <Button
              to="/catalog"
              variant="outline"
              showArrow={false}
              className="px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base"
            >
              Explore Services
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative z-10 mx-auto w-full max-w-[660px] lg:ml-auto lg:mr-0"
        >
          <motion.img
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            src="/images/home-hero.png"
            alt="Digital Marketing Agency growth strategy illustration"
            className="h-auto w-full object-contain drop-shadow-[0_22px_36px_rgba(109,18,33,0.16)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
