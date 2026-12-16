import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.07 }}
      className="group relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[.045] p-7 transition duration-500 hover:-translate-y-2 hover:border-[#c5ff4a]/50 hover:bg-white/[.08]"
    >
      <div className={`absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${service.gradient} opacity-[.10] blur-2xl transition group-hover:opacity-30`} />
      <div className="relative">
        <div className="mb-10 flex items-start justify-between">
          <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${service.gradient} text-white shadow-lg`}>
            <Icon size={25} />
          </div>
          <span className="font-display text-sm text-white/30">{service.number}</span>
        </div>
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#c5ff4a]">{service.category}</p>
        <h3 className="font-display text-2xl font-bold">{service.title}</h3>
        <p className="mt-3 min-h-[72px] text-sm leading-6 text-white/55">{service.description}</p>
        <Link
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:text-[#c5ff4a]"
        >
          Enquire now <ArrowUpRight size={16} />
        </Link>
      </div>
    </motion.article>
  );
}
