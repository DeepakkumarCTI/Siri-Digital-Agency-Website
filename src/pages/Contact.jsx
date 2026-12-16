import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  User,
  Youtube,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { services, siteInfo } from "../data/siteData";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const requestedService = searchParams.get("service");
    if (
      requestedService &&
      services.some((service) => service.title === requestedService)
    ) {
      setForm((current) => ({
        ...current,
        message: current.message || `I'm interested in ${requestedService}.`,
      }));
    }
  }, [searchParams]);

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      "Hi SIRI!",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Message: ${form.message || "I would like to know more about your services."}`,
    ].join("\n");

    window.open(
      `https://wa.me/${siteInfo.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpened(true);
  };

  const inputClass =
    "w-full rounded-xl border border-[#E7D8C6] bg-[#FDFBF8] py-3.5 pl-11 pr-4 text-sm text-[#1C1917] outline-none transition placeholder:text-[#A89F96] focus:border-[#6D1221] focus:bg-white";

  return (
    <>
      <Helmet>
        <title>Contact SIRI | Digital Marketing Agency Coimbatore</title>
        <meta
          name="description"
          content="Contact SIRI Digital Marketing Agency in Gandhipuram, Coimbatore for digital advertising and website creation."
        />
      </Helmet>

      <section className="relative overflow-hidden bg-[#FDF8F2] pb-8 pt-10 lg:pb-10 lg:pt-12">
        {/* Decorative burgundy waves */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#6D1221]/90 blur-[1px] opacity-90" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-60 w-96 rounded-tl-[160px] bg-[#6D1221]/90 opacity-90" />

        <div className="relative mx-auto grid max-w-[1520px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          {/* Left column */}
          <div className="lg:border-r lg:border-[#E2CEB9] lg:pr-12">
            <div className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
              <span>Get in Touch</span>
              <span className="h-[1px] w-16 bg-[#C89B7B]" />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#1C1917] sm:text-4xl"
            >
              We’d Love to
              <br />
              Hear From You
            </motion.h1>

            <p className="mt-3 max-w-sm text-sm leading-6 text-[#44403C] sm:text-base">
              Have a question or need our services? Feel free to reach out!
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={`tel:${siteInfo.phoneLink}`}
                className="group flex items-center gap-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#6D1221] text-white shadow-sm transition group-hover:bg-[#530D19]">
                  <Phone size={18} />
                </span>
                <span className="text-sm font-semibold text-[#1C1917] group-hover:text-[#6D1221]">
                  {siteInfo.phone}
                </span>
              </a>

              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#6D1221] text-white shadow-sm">
                  <MapPin size={18} />
                </span>
                <span className="max-w-xs text-sm leading-6 text-[#1C1917]">
                  {siteInfo.address}
                </span>
              </div>

              <a
                href={`mailto:${siteInfo.email}`}
                className="group flex items-center gap-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#6D1221] text-white shadow-sm transition group-hover:bg-[#530D19]">
                  <Mail size={18} />
                </span>
                <span className="text-sm font-semibold text-[#1C1917] group-hover:text-[#6D1221]">
                  {siteInfo.email}
                </span>
              </a>
            </div>

            {/* Social icons row */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href={`https://wa.me/${siteInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-sm transition hover:scale-105"
              >
                <Instagram size={17} />
              </a>
              <a
                href={`https://wa.me/${siteInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-full bg-[#1877F2] text-white shadow-sm transition hover:scale-105"
              >
                <Facebook size={17} />
              </a>
              <a
                href={`https://wa.me/${siteInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="grid h-9 w-9 place-items-center rounded-full bg-[#FF0000] text-white shadow-sm transition hover:scale-105"
              >
                <Youtube size={17} />
              </a>
              <a
                href={`https://wa.me/${siteInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Google"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#E7D8C6] bg-white text-[#4285F4] shadow-sm transition hover:scale-105"
              >
                <Search size={16} />
              </a>
            </div>
          </div>

          {/* Right column: Send Us a Message Card */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#EFE4D6] bg-white p-7 shadow-[0_20px_50px_-15px_rgba(109,18,33,0.14)] sm:p-9"
          >
            <h2 className="text-center font-display text-2xl font-bold text-[#1C1917]">
              Send Us a Message
            </h2>

            <div className="mt-6 space-y-4">
              <div className="relative">
                <User
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8B7E]"
                />
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  placeholder="Your Name"
                  className={inputClass}
                />
              </div>

              <div className="relative">
                <Mail
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8B7E]"
                />
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="Your Email"
                  className={inputClass}
                />
              </div>

              <div className="relative">
                <MessageSquare
                  size={17}
                  className="pointer-events-none absolute left-4 top-4 text-[#9A8B7E]"
                />
                <textarea
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Your Message"
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#6D1221] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#530D19]"
            >
              Send Message <ArrowRight size={16} />
            </button>

            {opened && (
              <p className="mt-4 text-center text-xs font-medium text-[#6D1221]">
                Your message has been opened in WhatsApp!
              </p>
            )}
          </motion.form>
        </div>
      </section>
    </>
  );
}
