import { motion } from "framer-motion";
import React from "react"

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080f35]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="font-display text-5xl font-bold tracking-[-.08em] text-white"
      >
        SIRI<span className="text-[#c5ff4a]">.</span>
      </motion.div>
      <div className="mt-5 h-[3px] w-40 overflow-hidden rounded-full bg-white/15">
        <motion.div
          className="h-full bg-[#c5ff4a]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.15, ease: "easeInOut" }}
        />
      </div>
      <p className="mt-4 text-[10px] font-bold uppercase tracking-[.35em] text-white/50">
        Ideas into impact
      </p>
    </motion.div>
  );
}
