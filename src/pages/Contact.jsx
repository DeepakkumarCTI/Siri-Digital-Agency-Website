import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Check,
  ClipboardList,
  Globe2,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Rocket,
  Smartphone,
  Target,
  User,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { services, siteInfo } from "../data/siteData";

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

// Smaller type and padding on phones; the sm: classes restore the desktop sizes
const inputBase =
  "w-full rounded-xl border border-[#E7D8C6] bg-[#FDFBF8] py-2.5 pl-10 pr-3 text-[13px] text-[#1C1917] outline-none transition duration-300 placeholder:text-[#A89F96] focus:border-[#6D1221] focus:bg-white focus:ring-4 focus:ring-[#6D1221]/10 sm:py-3 sm:pl-11 sm:pr-4 sm:text-sm";

const labelBase =
  "mb-1 block text-[11px] font-semibold text-[#44403C] sm:mb-1.5 sm:text-xs";

const iconBase =
  "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A8B7E] sm:left-4";

const steps = [
  {
    title: "Tell us your goals",
    text: "Share your business, budget and the platforms you’re interested in.",
    icon: MessageSquare,
  },
  {
    title: "We build your plan",
    text: "We choose the right channels and customize the scope to fit your goals.",
    icon: Target,
  },
  {
    title: "Campaigns go live",
    text: "Most Instagram, Facebook and Google Ad campaigns go live within 2–4 business days.",
    icon: Rocket,
  },
];

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [searchParams] = useSearchParams();

  const requestedService = searchParams.get("service");
  const validService = services.some((s) => s.title === requestedService)
    ? requestedService
    : "";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: validService,
    message: "",
  });
  const [sent, setSent] = useState(false);

  // Pre-select the service when the visitor arrives from a "Get Pricing" button
  useEffect(() => {
    if (validService) {
      setForm((current) => ({ ...current, service: validService }));
    }
  }, [validService]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      "Hi SIRI!",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      form.service ? `Service: ${form.service}` : null,
      `Message: ${form.message || "I would like to know more about your services."}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${siteInfo.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  };

  const resetForm = () => {
    setSent(false);
    setForm({ name: "", phone: "", email: "", service: "", message: "" });
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteInfo.address
  )}`;

  const contactLinks = [
    {
      label: "Call us",
      value: siteInfo.phone,
      href: `tel:${siteInfo.phoneLink}`,
      icon: Phone,
    },
    {
      label: "WhatsApp",
      value: "Chat with us instantly",
      href: `https://wa.me/${siteInfo.whatsapp}`,
      icon: MessageSquare,
      external: true,
    },
    {
      label: "Email",
      value: siteInfo.email,
      href: `mailto:${siteInfo.email}`,
      icon: Mail,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact SIRI | Digital Marketing Agency Coimbatore</title>
        <meta
          name="description"
          content="Contact SIRI Digital Marketing Agency in Gandhipuram, Coimbatore for digital advertising and website creation."
        />
      </Helmet>

<<<<<<< HEAD
      <section className="relative overflow-hidden bg-[#FDF8F2] pb-8 pt-10 lg:pb-10 lg:pt-12">
        {/* Decorative burgundy waves */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#6D1221]/90 blur-[1px] opacity-90" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-60 w-96 rounded-tl-[160px] bg-[#6D1221]/90 opacity-90" />
=======
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-[#FDF8F2] pb-10 pt-8 sm:pb-14 sm:pt-12 lg:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(#E3CDB5 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
>>>>>>> 154eb01 (Update by Deepak)

        {!reduceMotion && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-16 h-56 w-56 rounded-full bg-[#F5E4D0]/80 blur-3xl sm:h-80 sm:w-80"
            animate={{ x: [0, -24, 0], y: [0, 18, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        <div className="relative mx-auto grid max-w-[1520px] gap-8 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
          {/* Left: heading, location pills, quick contact buttons */}
          <motion.div variants={stagger(0.1)} initial="hidden" animate="show">
            <motion.div
              variants={rise}
              className="mb-2.5 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.2em] text-[#9A5B3C] sm:mb-3 sm:gap-3 sm:text-xs"
            >
              <span>Get in Touch</span>
              <motion.span
                className="h-px w-8 origin-left bg-[#C89B7B] sm:w-16"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              />
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display text-[1.6rem] font-extrabold leading-[1.12] tracking-tight text-[#1C1917] min-[400px]:text-[1.85rem] sm:text-4xl lg:text-[2.85rem]"
            >
              We’d Love to Hear{" "}
              <span className="bg-gradient-to-r from-[#6D1221] via-[#B3324A] to-[#9A5B3C] bg-clip-text text-transparent">
                From You
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-2.5 max-w-xl text-[13px] leading-5 text-[#44403C] sm:mt-3 sm:text-base sm:leading-7"
            >
              Tell us about your business and goals. We’ll get back to you with
              a plan that fits your budget.
            </motion.p>

            {/* Location and coverage */}
            <motion.div variants={rise} className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE4D6] bg-white px-3 py-1 text-[11px] font-semibold text-[#6D1221] shadow-sm sm:px-3.5 sm:py-1.5 sm:text-xs">
                <MapPin size={12} />
                Gandhipuram, Coimbatore
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE4D6] bg-white px-3 py-1 text-[11px] font-semibold text-[#6D1221] shadow-sm sm:px-3.5 sm:py-1.5 sm:text-xs">
                <Globe2 size={12} />
                Serving Tamil Nadu &amp; India
              </span>
            </motion.div>

            {/* Quick contact buttons */}
            <motion.div variants={rise} className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-2.5">
              <a
                href={`tel:${siteInfo.phoneLink}`}
                className="inline-flex flex-col items-center justify-center gap-1 rounded-xl bg-[#6D1221] px-2 py-2.5 text-[11px] font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#530D19] sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 sm:py-3 sm:text-sm"
              >
                <Phone size={15} />
                Call now
              </a>
              <a
                href={`https://wa.me/${siteInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-col items-center justify-center gap-1 rounded-xl bg-[#4F7A5A] px-2 py-2.5 text-[11px] font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#3E6148] sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 sm:py-3 sm:text-sm"
              >
                <MessageSquare size={15} />
                WhatsApp
              </a>
              <a
                href={`mailto:${siteInfo.email}`}
                className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-[#6D1221]/30 bg-white px-2 py-2.5 text-[11px] font-semibold text-[#6D1221] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#FBF3EA] sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 sm:py-3 sm:text-sm"
              >
                <Mail size={15} />
                Email us
              </a>
            </motion.div>
          </motion.div>

          {/* Right: what happens next */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="relative rounded-2xl border border-[#EFE4D6] bg-white p-5 shadow-[0_20px_50px_-15px_rgba(109,18,33,0.14)] sm:rounded-3xl sm:p-7"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#FBF3EA] text-[#6D1221] sm:h-10 sm:w-10">
                <ClipboardList size={16} className="sm:hidden" />
                <ClipboardList size={18} className="hidden sm:block" />
              </span>
              <h2 className="font-display text-base font-bold text-[#1C1917] sm:text-xl">
                What happens next
              </h2>
            </div>

            <ol className="relative mt-5 space-y-4 sm:mt-6 sm:space-y-5">
              {/* Connecting line behind the step numbers */}
              <span
                aria-hidden
                className="absolute left-[13px] top-3 bottom-3 w-px bg-gradient-to-b from-[#6D1221] via-[#B3324A] to-[#E8B86D] sm:left-[15px] sm:top-4 sm:bottom-4"
              />

              {steps.map((step, i) => {
                const StepIcon = step.icon;
                return (
                  <motion.li
                    key={step.title}
                    variants={rise}
                    initial="hidden"
                    animate="show"
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="relative flex gap-3.5 sm:gap-4"
                  >
                    <span className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#6D1221] to-[#B3324A] text-white shadow-md sm:h-8 sm:w-8">
                      <StepIcon size={12} className="sm:hidden" />
                      <StepIcon size={14} className="hidden sm:block" />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="font-display text-[13px] font-bold text-[#1C1917] sm:text-sm">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-4 text-[#57534E] sm:mt-1 sm:text-sm sm:leading-5">
                        {step.text}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </motion.div>
        </div>
      </section>

      {/* ---------- Body: contact details + form ---------- */}
      <section className="relative mx-auto max-w-[1520px] px-4 pb-16 pt-5 sm:px-6 sm:pt-6 lg:pb-20">
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* Contact details card */}
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#7A1829] via-[#6D1221] to-[#4A0B16] p-5 text-white shadow-xl sm:rounded-3xl sm:p-8"
          >
            {!reduceMotion && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#E8B86D]/20 blur-3xl"
                animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              />
            )}

            <div className="relative">
              <h2 className="font-display text-lg font-bold sm:text-2xl">
                Contact details
              </h2>
              <p className="mt-1 text-[11px] leading-4 text-white/75 sm:mt-1.5 sm:text-sm sm:leading-5">
                Reach us by phone, WhatsApp or email.
              </p>

              <motion.ul
                variants={stagger(0.1, 0.15)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3"
              >
                {contactLinks.map(({ label, value, href, icon: Icon, external }) => (
                  <motion.li key={label} variants={rise}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 sm:gap-3.5 sm:rounded-2xl sm:p-4"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#6D1221] shadow-sm transition group-hover:scale-105 sm:h-10 sm:w-10">
                        <Icon size={15} className="sm:hidden" />
                        <Icon size={17} className="hidden sm:block" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-white/65 sm:text-[10px]">
                          {label}
                        </span>
                        <span className="block truncate text-[13px] font-semibold sm:text-sm">
                          {value}
                        </span>
                      </span>
                      <ArrowRight
                        size={14}
                        className="ml-auto shrink-0 text-white/60 transition group-hover:translate-x-0.5 group-hover:text-white sm:size-[15px]"
                      />
                    </a>
                  </motion.li>
                ))}

                <motion.li variants={rise}>
                  <div className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-3 sm:gap-3.5 sm:rounded-2xl sm:p-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#6D1221] shadow-sm sm:h-10 sm:w-10">
                      <MapPin size={15} className="sm:hidden" />
                      <MapPin size={17} className="hidden sm:block" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-white/65 sm:text-[10px]">
                        Visit us
                      </span>
                      <span className="block text-[13px] leading-5 sm:text-sm sm:leading-6">
                        {siteInfo.address}
                      </span>
                    </span>
                  </div>
                </motion.li>
              </motion.ul>

              <motion.a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={reduceMotion ? {} : { y: -2 }}
                whileTap={reduceMotion ? {} : { scale: 0.98 }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E8B86D] px-4 py-2 text-[11px] font-bold text-[#2D080F] shadow-sm transition hover:bg-[#F5D9A8] sm:mt-6 sm:px-5 sm:py-2.5 sm:text-xs"
              >
                <Navigation size={13} />
                Get directions
              </motion.a>
            </div>
          </motion.aside>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="rounded-2xl border border-[#EFE4D6] bg-white p-5 shadow-[0_20px_50px_-15px_rgba(109,18,33,0.14)] sm:rounded-3xl sm:p-9"
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex flex-col items-center py-6 text-center sm:py-8"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                    className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#4F7A5A] to-[#9DC08B] text-white shadow-lg sm:h-16 sm:w-16"
                  >
                    <Check size={26} className="sm:hidden" />
                    <Check size={30} className="hidden sm:block" />
                  </motion.span>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#1C1917] sm:mt-5 sm:text-2xl">
                    Almost there!
                  </h2>
                  <p className="mt-2 max-w-sm text-[13px] leading-5 text-[#57534E] sm:text-sm sm:leading-6">
                    We’ve opened WhatsApp with your message. Press send there
                    and our team will reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-5 rounded-full border border-[#6D1221]/30 px-4 py-2 text-[11px] font-bold text-[#6D1221] transition hover:bg-[#FBF3EA] sm:mt-6 sm:px-5 sm:py-2.5 sm:text-xs"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#FBF3EA] text-[#6D1221] sm:h-10 sm:w-10">
                      <MessageSquare size={16} className="sm:hidden" />
                      <MessageSquare size={18} className="hidden sm:block" />
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#1C1917] sm:text-2xl">
                        Send us a message
                      </h2>
                      <p className="text-[11px] leading-4 text-[#57534E] sm:text-xs sm:leading-5">
                        Opens in WhatsApp so you can send it instantly.
                      </p>
                    </div>
                  </div>

                  <motion.div
                    variants={stagger(0.08, 0.1)}
                    initial="hidden"
                    animate="show"
                    className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4"
                  >
                    <motion.div variants={rise} className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                      <div>
                        <label htmlFor="name" className={labelBase}>
                          Your name
                        </label>
                        <div className="relative">
                          <User size={15} className={`${iconBase} sm:size-[17px]`} />
                          <input
                            id="name"
                            required
                            name="name"
                            autoComplete="name"
                            value={form.name}
                            onChange={updateField}
                            placeholder="Full name"
                            className={inputBase}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="phone" className={labelBase}>
                          Phone number
                        </label>
                        <div className="relative">
                          <Smartphone size={15} className={`${iconBase} sm:size-[17px]`} />
                          <input
                            id="phone"
                            required
                            type="tel"
                            name="phone"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={updateField}
                            placeholder="+91 00000 00000"
                            className={inputBase}
                          />
                        </div>
                      </div>
                    </motion.div>

                    <motion.div variants={rise}>
                      <label htmlFor="email" className={labelBase}>
                        Email address
                      </label>
                      <div className="relative">
                        <Mail size={15} className={`${iconBase} sm:size-[17px]`} />
                        <input
                          id="email"
                          required
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={updateField}
                          placeholder="you@business.com"
                          className={inputBase}
                        />
                      </div>
                    </motion.div>

                    <motion.div variants={rise}>
                      <label htmlFor="service" className={labelBase}>
                        Service you’re interested in
                      </label>
                      <div className="relative">
                        <Briefcase size={15} className={`${iconBase} sm:size-[17px]`} />
                        <select
                          id="service"
                          name="service"
                          value={form.service}
                          onChange={updateField}
                          className={inputBase}
                        >
                          <option value="">Select a service</option>
                          {services.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </motion.div>

                    <motion.div variants={rise}>
                      <label htmlFor="message" className={labelBase}>
                        Message{" "}
                        <span className="font-normal text-[#9A8B7E]">(optional)</span>
                      </label>
                      <div className="relative">
                        <MessageSquare
                          size={15}
                          className="pointer-events-none absolute left-3.5 top-3.5 text-[#9A8B7E] sm:left-4 sm:top-4 sm:size-[17px]"
                        />
                        <textarea
                          id="message"
                          name="message"
                          rows="4"
                          value={form.message}
                          onChange={updateField}
                          placeholder="Tell us about your business and goals"
                          className={`${inputBase} resize-none`}
                        />
                      </div>
                    </motion.div>

                    <motion.div variants={rise}>
                      <motion.button
                        type="submit"
                        whileHover={reduceMotion ? {} : { y: -2 }}
                        whileTap={reduceMotion ? {} : { scale: 0.98 }}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6D1221] px-6 py-3 text-[13px] font-semibold text-white shadow-md transition hover:bg-[#530D19] hover:shadow-lg sm:gap-2.5 sm:py-3.5 sm:text-sm"
                      >
                        Send message <ArrowRight size={15} className="sm:size-4" />
                      </motion.button>
                      <p className="mt-2.5 text-center text-[10px] text-[#8A7F76] sm:mt-3 sm:text-[11px]">
                        We only use your details to reply to your enquiry.
                      </p>
                    </motion.div>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}