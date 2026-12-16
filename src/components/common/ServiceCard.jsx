import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  // Cursor position inside the card, 0 → 1
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  // Gentle tilt toward the cursor (mouse only; touch devices don't fire mouse-move)
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 160, damping: 20 });

  // Soft maroon spotlight that follows the cursor
  const spotX = useTransform(mx, [0, 1], ["0%", "100%"]);
  const spotY = useTransform(my, [0, 1], ["0%", "100%"]);
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${spotX} ${spotY}, rgba(109,18,33,0.10), transparent 70%)`;

  const handleMove = (e) => {
    if (reduceMotion) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformPerspective: 1000,
      }}
      className="h-full"
    >
      <Link
        to={`/contact?service=${encodeURIComponent(service.title)}`}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#EFE4D6] bg-white p-3 shadow-[0_10px_28px_-12px_rgba(109,18,33,0.1)] transition-all duration-500 hover:-translate-y-1 hover:border-[#6D1221]/35 hover:shadow-[0_22px_44px_-14px_rgba(109,18,33,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D1221]/50 sm:rounded-2xl sm:p-5 sm:hover:-translate-y-1.5"
      >
        {/* Cursor spotlight (desktop) */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block"
          style={{ background: spotlight }}
        />

        {/* Accent line that draws across the bottom on hover */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#6D1221] to-[#B3324A] transition-transform duration-700 ease-out group-hover:scale-x-100" />

        <div className="relative">
          <div className="flex items-start justify-between gap-2 sm:gap-3">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3.5">
              <motion.div
                whileHover={reduceMotion ? {} : { rotate: [0, -10, 10, 0], scale: 1.08 }}
                transition={{ duration: 0.6 }}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white shadow-sm transition-shadow duration-500 group-hover:shadow-[0_8px_18px_-6px_rgba(109,18,33,0.45)] sm:h-11 sm:w-11 sm:rounded-xl ${service.iconBg}`}
              >
                <Icon size={17} className="sm:hidden" />
                <Icon size={21} className="hidden sm:block" />
              </motion.div>
              <h3 className="font-display text-sm font-bold leading-tight text-[#1C1917] transition-transform duration-500 group-hover:translate-x-0.5 sm:text-base sm:leading-snug">
                {service.title}
              </h3>
            </div>

            {/* Arrow chip: fills on hover and slides forward */}
            <span className="relative grid h-6 w-6 shrink-0 place-items-center overflow-hidden rounded-full bg-[#F5EDE3] text-[#6D1221] transition-colors duration-500 group-hover:text-white sm:h-7 sm:w-7">
              <span className="absolute inset-0 origin-center scale-0 rounded-full bg-[#6D1221] transition-transform duration-500 ease-out group-hover:scale-100" />
              <ArrowRight
                size={12}
                className="relative transition-transform duration-500 ease-out group-hover:translate-x-0.5 sm:hidden"
              />
              <ArrowRight
                size={14}
                className="relative hidden transition-transform duration-500 ease-out group-hover:translate-x-0.5 sm:block"
              />
            </span>
          </div>

          <p className="mt-2.5 text-[11px] leading-4 text-[#57534E] transition-colors duration-500 group-hover:text-[#44403C] sm:mt-4 sm:text-xs sm:leading-5">
            {service.shortDesc || service.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}