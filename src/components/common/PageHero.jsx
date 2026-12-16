import { motion } from "framer-motion";

function OrbitLines() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -right-32 top-12 h-[440px] w-[440px] rounded-full border border-[#c5ff4a]/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -right-10 top-28 h-[300px] w-[300px] rounded-full border border-dashed border-cyan-300/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent"
        animate={{ opacity: [0.15, 0.65, 0.15], scaleX: [0.25, 1, 0.25] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
    </div>
  );
}

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 py-24 sm:py-32">
      <OrbitLines />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-5 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.28em] text-[#c5ff4a]">
          <span className="h-px w-8 bg-[#c5ff4a]" />
          {eyebrow}
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-5xl font-bold leading-[1.02] tracking-[-.06em] sm:text-7xl"
        >
          {title}
        </motion.h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-white/55">{description}</p>
      </div>
    </section>
  );
}
