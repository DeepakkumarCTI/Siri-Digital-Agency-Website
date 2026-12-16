import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65 }}
      className="max-w-2xl"
    >
      <div className={`mb-5 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.28em] ${light ? "text-[#101a3e]/65" : "text-[#c5ff4a]"}`}>
        <span className={`h-px w-8 ${light ? "bg-[#101a3e]" : "bg-[#c5ff4a]"}`} />
        {eyebrow}
      </div>
      <h2 className={`font-display text-4xl font-bold leading-[1.08] tracking-[-.05em] sm:text-5xl ${light ? "text-[#101a3e]" : "text-white"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 max-w-xl text-base leading-7 ${light ? "text-[#101a3e]/65" : "text-white/55"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
