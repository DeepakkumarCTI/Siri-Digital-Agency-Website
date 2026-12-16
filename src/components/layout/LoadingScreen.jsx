import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#FDF8F2] px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
    >
      {/* Soft ambient warm glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#E8B86D]/20 blur-3xl" />

      {/* Animated logo emblem with rotating halo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative flex flex-col items-center"
      >
        <div className="relative grid h-32 w-32 place-items-center">
          {/* Outer rotating dashed gold ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-[#D99B38]/60"
          />
          {/* Inner pulsing burgundy ring */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.7, 0.35] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-2 rounded-full border border-[#6D1221]/25"
          />
          {/* Official SIRI logo */}
          <motion.img
            src="/images/siri-logo.png"
            alt="SIRI Digital Marketing Agency"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 h-20 w-auto object-contain drop-shadow-[0_10px_20px_rgba(109,18,33,0.14)]"
          />
        </div>

        <p className="mt-4 font-display text-xl font-extrabold tracking-tight text-[#1C1917]">
          SIRI <span className="text-[#6D1221]">Digital Marketing</span>
        </p>

        {/* Burgundy-to-gold progress bar */}
        <div className="mt-4 h-[3px] w-44 overflow-hidden rounded-full bg-[#6D1221]/15">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#6D1221] via-[#D99B38] to-[#6D1221]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.15, ease: "easeInOut" }}
          />
        </div>

        <p className="mt-3 text-[10px] font-bold uppercase tracking-[.32em] text-[#8A6552]">
          Grow Your Business Online
        </p>
      </motion.div>
    </motion.div>
  );
}
