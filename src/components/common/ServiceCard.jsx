import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <Link
        to={`/contact?service=${encodeURIComponent(service.title)}`}
        className="group flex h-full flex-col justify-between rounded-2xl border border-[#EFE4D6] bg-white p-5 shadow-[0_10px_28px_-12px_rgba(109,18,33,0.1)] transition duration-300 hover:-translate-y-1 hover:border-[#6D1221]/35 hover:shadow-[0_16px_36px_-12px_rgba(109,18,33,0.18)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${service.iconBg} text-white shadow-sm`}
            >
              <Icon size={21} />
            </div>
            <h3 className="font-display text-base font-bold leading-snug text-[#1C1917]">
              {service.title}
            </h3>
          </div>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#6D1221] text-white transition group-hover:translate-x-0.5 group-hover:bg-[#530D19]">
            <ArrowRight size={14} />
          </span>
        </div>

        <p className="mt-4 text-xs leading-5 text-[#57534E]">
          {service.shortDesc || service.description}
        </p>
      </Link>
    </motion.div>
  );
}
