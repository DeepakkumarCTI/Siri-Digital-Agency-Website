import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FDF8F2]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="font-display text-5xl font-extrabold tracking-tight text-[#6D1221]"
      >
        SIRI<span className="text-[#D99B38]">.</span>
      </motion.div>
      <div className="mt-5 h-[3px] w-40 overflow-hidden rounded-full bg-[#6D1221]/15">
        <motion.div
          className="h-full bg-[#6D1221]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
        />
      </div>
      <p className="mt-4 text-[10px] font-bold uppercase tracking-[.32em] text-[#8A6552]">
        Grow Your Business Online
      </p>
    </motion.div>
  );
}
