import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";
import { siteInfo } from "../../data/siteData";

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const message = encodeURIComponent(
    "Hi SIRI, I would like to know more about your digital marketing services."
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="w-[min(300px,calc(100vw-40px))] rounded-2xl border border-white/10 bg-[#111b49] p-5 shadow-2xl shadow-black/40"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-[#c5ff4a] text-[#101a3e]">
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="font-bold">Chat with SIRI</p>
                <p className="text-xs text-white/50">We’re happy to help</p>
              </div>
            </div>
            <p className="mb-4 text-sm leading-6 text-white/70">
              Tell us about your business and let’s plan your digital growth.
            </p>
            <a
              href={`https://wa.me/${siteInfo.whatsapp}?text=${message}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#c5ff4a] px-4 py-3 text-sm font-extrabold text-[#101a3e] transition hover:bg-white"
            >
              Start WhatsApp chat <ArrowUpRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close WhatsApp popup" : "Open WhatsApp popup"}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#c5ff4a] text-[#101a3e] shadow-[0_8px_35px_rgba(197,255,74,.25)] transition hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full border border-[#c5ff4a] opacity-30" />
        {open ? <X size={24} /> : <MessageCircle size={25} />}
      </button>
    </div>
  );
}
