import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, ArrowRight } from "lucide-react";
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
            className="w-[min(300px,calc(100vw-40px))] rounded-2xl border border-[#EFE4D6] bg-white p-5 shadow-2xl shadow-[#6D1221]/15"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-[#6D1221] text-white">
                <MessageCircle size={19} />
              </div>
              <div>
                <p className="font-bold text-[#1C1917]">Chat with SIRI</p>
                <p className="text-xs text-[#78716C]">We’re happy to help</p>
              </div>
            </div>
            <p className="mb-4 text-sm leading-6 text-[#57534E]">
              Tell us about your business and let’s plan your digital growth.
            </p>
            <a
              href={`https://wa.me/${siteInfo.whatsapp}?text=${message}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#6D1221] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#530D19]"
            >
              Start WhatsApp Chat <ArrowRight size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close WhatsApp popup" : "Open WhatsApp popup"}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#6D1221] text-white shadow-[0_8px_28px_rgba(109,18,33,0.32)] transition hover:scale-105 hover:bg-[#530D19]"
      >
        <span className="absolute inset-0 animate-ping rounded-full border border-[#6D1221] opacity-25" />
        {open ? <X size={23} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
