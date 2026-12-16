import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";
import Button from "../common/Button";

function AnimatedOrbit() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -right-32 top-24 h-[480px] w-[480px] rounded-full border border-[#c5ff4a]/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -right-16 top-40 h-[350px] w-[350px] rounded-full border border-dashed border-cyan-300/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -left-40 bottom-[-230px] h-[430px] w-[430px] rounded-full border border-violet-400/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute left-0 top-1/2 h-px w-full origin-left bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent"
        animate={{ scaleX: [0.25, 1, 0.25], opacity: [0.2, 0.7, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[680px] overflow-hidden">
      <AnimatedOrbit />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-32 lg:pt-28">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="mb-5 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.28em] text-[#c5ff4a]">
              <span className="h-px w-8 bg-[#c5ff4a]" />
              Coimbatore · Digital marketing agency
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-[clamp(3.5rem,8vw,6.7rem)] font-bold leading-[.91] tracking-[-.075em]"
          >
            Make your
            <br />
            brand{" "}
            <span className="relative inline-block text-[#c5ff4a]">
              impossible
              <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 350 18" fill="none">
                <motion.path
                  d="M3 12C88 -1 240 -1 346 10"
                  stroke="#c5ff4a"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.9, duration: 1.2 }}
                />
              </svg>
            </span>
            <br />
            to ignore<span className="text-[#ff5caa]">.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mt-9 max-w-lg text-lg leading-8 text-white/60"
          >
            Smart digital marketing, memorable creative and websites that help your business get noticed — and grow.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Button to="/contact">Start a project</Button>
            <Button to="/catalog" variant="outline">
              Explore services
            </Button>
          </motion.div>
          <div className="mt-12 flex items-center gap-4 text-xs font-semibold text-white/40">
            <span className="flex -space-x-2">
              {["#ff5caa", "#5bd8ff", "#c5ff4a"].map((color) => (
                <i key={color} className="h-7 w-7 rounded-full border-2 border-[#080f35]" style={{ background: color }} />
              ))}
            </span>
            Your local partner for digital growth
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="relative mx-auto w-full max-w-[510px]"
        >
          <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-[#c5ff4a]/20 via-cyan-400/10 to-fuchsia-500/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.3rem] border border-white/15 bg-[#111b49] p-5 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#c5ff4a]" />
                <span className="text-xs font-bold tracking-widest text-white/65">SIRI / CREATIVE STUDIO</span>
              </div>
              <span className="text-[10px] text-white/35">01 — 05</span>
            </div>
            <div className="relative mt-5 overflow-hidden rounded-[1.5rem] bg-[#07143f] p-7 sm:p-9">
              <div className="absolute -right-12 -top-10 h-52 w-52 rounded-full border-[25px] border-[#c5ff4a]/10" />
              <div className="relative">
                <span className="inline-flex rounded-full bg-[#ff5caa] px-3 py-1 text-[9px] font-extrabold uppercase tracking-widest">
                  Digital, but different
                </span>
                <h2 className="mt-8 font-display text-5xl font-bold leading-[.95] tracking-[-.06em] sm:text-6xl">
                  Think
                  <br />
                  <span className="text-[#c5ff4a]">bigger.</span>
                  <br />
                  Grow faster.
                </h2>
                <p className="mt-6 max-w-[230px] text-sm leading-6 text-white/55">
                  Your business deserves a bold digital presence.
                </p>
              </div>
              <motion.div
                className="absolute bottom-7 right-6 grid h-20 w-20 place-items-center rounded-full bg-[#c5ff4a] text-[#101a3e]"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              >
                <ArrowUpRight size={34} />
              </motion.div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-4">
              {[["ADS", "Reach"], ["WEB", "Create"], ["GROW", "Scale"]].map(([title, sub]) => (
                <div key={title} className="rounded-xl bg-white/[.05] px-3 py-3">
                  <p className="font-display text-sm font-bold text-[#c5ff4a]">{title}</p>
                  <p className="mt-1 text-[10px] text-white/40">{sub}</p>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -left-7 top-24 hidden rounded-2xl border border-white/15 bg-[#18245a] p-4 shadow-xl sm:block"
          >
            <TrendingUp className="text-[#c5ff4a]" />
            <p className="mt-2 text-xs font-bold">Growth mindset</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-6 -right-4 rounded-2xl border border-white/15 bg-[#18245a] p-4 shadow-xl"
          >
            <Sparkles className="text-[#ff5caa]" />
            <p className="mt-2 text-xs font-bold">Creative energy</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
