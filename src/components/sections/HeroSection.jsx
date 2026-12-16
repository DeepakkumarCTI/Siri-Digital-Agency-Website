import { motion } from "framer-motion";
import Button from "../common/Button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FDF8F2] pb-8 pt-10 lg:pb-12 lg:pt-14">
      {/* Warm peach/beige organic background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-28 -top-24 h-[520px] w-[520px] rounded-full bg-[#F5E4D0]/70 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-48 w-72 rounded-tl-[120px] bg-[#6D1221]/90 opacity-90 lg:h-56 lg:w-96" />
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

      <div className="relative mx-auto grid max-w-[1520px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]"
          >
            <span>Grow Your Business Online</span>
            <span className="h-[1px] w-16 bg-[#C89B7B]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-[clamp(2.65rem,5.2vw,4.15rem)] font-extrabold leading-[1.08] tracking-tight text-[#1C1917]"
          >
            Digital Marketing
            <br />
            Agency
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 max-w-md text-base leading-7 text-[#44403C] sm:text-lg"
          >
            Your Growth Partner for Smart Digital Strategies and Real Results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button to="/contact">Get Started</Button>
            <Button to="/catalog" variant="outline" showArrow={false}>
              Explore Services
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative z-10 mx-auto w-full max-w-[580px] lg:ml-auto lg:mr-0"
        >
          <div className="overflow-hidden rounded-[2rem] border border-[#EFE4D6] bg-[#FDF8F2] shadow-[0_20px_50px_-15px_rgba(109,18,33,0.18)]">
            <img
              src="/images/home-hero.jpg"
              alt="Digital Marketing Agency growth strategy illustration"
              className="h-auto w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
