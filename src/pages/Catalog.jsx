import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Check, HelpCircle } from "lucide-react";
import Button from "../components/common/Button";
import ServiceCard from "../components/common/ServiceCard";
import { services } from "../data/siteData";

const packages = [
  {
    name: "Starter Growth",
    subtitle: "Ideal for local businesses starting out",
    featured: false,
    items: [
      "1 Primary Ad Platform (Instagram or Facebook)",
      "Audience & Location Targeting",
      "Monthly Performance Summary",
      "WhatsApp Enquiry Setup",
    ],
  },
  {
    name: "Business Accelerator",
    subtitle: "Best for consistent leads & brand reach",
    featured: true,
    items: [
      "Multi-Channel Ads (Meta + Google Ads)",
      "Creative Ad Copy & Visual Direction",
      "Bi-Weekly Optimization & Reporting",
      "Conversion & Lead Tracking",
    ],
  },
  {
    name: "Full Digital Suite",
    subtitle: "Complete online presence + paid growth",
    featured: false,
    items: [
      "Custom Responsive Website Creation",
      "Instagram, Facebook, YouTube & Google Ads",
      "Dedicated Account Support",
      "End-to-End Funnel Strategy",
    ],
  },
];

const faqs = [
  {
    q: "How soon can my ad campaigns go live?",
    a: "Once we finalize your goals and creatives, most Instagram, Facebook, and Google Ad campaigns go live within 2–4 business days.",
  },
  {
    q: "Is ad spend separate from agency management?",
    a: "Yes. Your ad budget goes directly to the ad platforms (Meta, Google, YouTube) with complete transparency on every rupee spent.",
  },
  {
    q: "Can I combine Website Creation with Digital Ads?",
    a: "Absolutely. Pairing a fast, mobile-friendly website with Google or Meta Ads improves conversion rates and lowers lead costs.",
  },
  {
    q: "Do you work with businesses outside Coimbatore?",
    a: "Yes! While our office is in Gandhipuram, Coimbatore, we partner with businesses across Tamil Nadu and India.",
  },
];

export default function Catalog() {
  return (
    <>
      <Helmet>
        <title>Our Services | SIRI Digital Marketing Agency</title>
        <meta
          name="description"
          content="Explore Instagram Ads, Facebook Ads, YouTube Ads, Google Ads and website creation services from SIRI."
        />
      </Helmet>

      {/* Top Services Hero */}
      <section className="relative overflow-hidden bg-[#FDF8F2] pb-8 pt-10 lg:pt-14">
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#F5E4D0]/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1520px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <div className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
              <span>Our Services</span>
              <span className="h-[1px] w-16 bg-[#C89B7B]" />
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#1C1917] sm:text-4xl lg:text-[2.85rem]"
            >
              Comprehensive
              <br />
              Digital Marketing Services
            </motion.h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[#44403C] sm:text-base">
              From strategy to success — we offer a complete range of digital
              marketing services.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto w-full max-w-[360px]"
          >
            <div className="overflow-hidden rounded-3xl border border-[#EFE4D6] bg-[#FDF8F2] shadow-[0_16px_40px_-14px_rgba(109,18,33,0.16)]">
              <img
                src="/images/catalog-target.jpg"
                alt="Targeted digital marketing growth illustration"
                className="h-auto w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 1: Services Grid + Let's Grow Together Card */}
      <section className="mx-auto max-w-[1520px] px-4 pb-14 pt-4 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#7A1829] via-[#6D1221] to-[#4A0B16] p-7 text-white shadow-xl">
            <div className="relative z-10">
              <h2 className="font-display text-2xl font-bold leading-tight">
                Let’s Grow
                <br />
                Together
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/85">
                Start your digital journey with us today.
              </p>
            </div>

            <div className="relative z-10 mt-8">
              <Button
                to="/contact"
                variant="gold"
                className="px-5 py-2.5 text-xs"
              >
                Contact Us
              </Button>
            </div>

            <svg
              className="pointer-events-none absolute bottom-3 right-3 h-20 w-24 text-[#E8B86D]/35"
              viewBox="0 0 100 80"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="12" y="54" width="11" height="22" rx="2" />
              <rect x="31" y="42" width="11" height="34" rx="2" />
              <rect x="50" y="30" width="11" height="46" rx="2" />
              <rect x="69" y="16" width="11" height="60" rx="2" />
              <path
                d="M12 46 L42 30 L62 20 L84 6"
                stroke="#E8B86D"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Section 2: What's Included in Every Service */}
      <section className="border-y border-[#EFE4D6] bg-[#F8EFE4]/70 py-14">
        <div className="mx-auto max-w-[1520px] px-4 sm:px-6">
          <div className="mb-8">
            <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
              <span>Service Deliverables</span>
              <span className="h-[1px] w-14 bg-[#C89B7B]" />
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
              What’s Included in Each Service
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="rounded-2xl border border-[#EFE4D6] bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`grid h-10 w-10 place-items-center rounded-xl ${service.iconBg} text-white`}
                    >
                      <Icon size={19} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#9A5B3C]">
                        {service.category}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#1C1917]">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-[#57534E]">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[#EFE4D6] pt-4">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-2 text-xs font-medium text-[#1C1917]"
                      >
                        <Check size={14} className="shrink-0 text-[#6D1221]" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Flexible Growth Packages */}
      <section className="mx-auto max-w-[1520px] px-4 py-14 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
            Growth Plans
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
            Flexible Packages for Every Stage
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#57534E]">
            Choose a starting point and we’ll customize the scope to fit your
            goals and budget.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`flex flex-col justify-between rounded-3xl p-7 shadow-sm ${
                pkg.featured
                  ? "bg-gradient-to-br from-[#7A1829] via-[#6D1221] to-[#4A0B16] text-white shadow-xl"
                  : "border border-[#EFE4D6] bg-white text-[#1C1917]"
              }`}
            >
              <div>
                {pkg.featured && (
                  <span className="mb-3 inline-block rounded-full bg-[#E8B86D] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#2D080F]">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold">{pkg.name}</h3>
                <p
                  className={`mt-1.5 text-xs ${
                    pkg.featured ? "text-white/80" : "text-[#57534E]"
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <ul className="mt-6 space-y-3">
                  {pkg.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-5"
                    >
                      <Check
                        size={16}
                        className={`mt-0.5 shrink-0 ${
                          pkg.featured ? "text-[#E8B86D]" : "text-[#6D1221]"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  to={`/contact?service=${encodeURIComponent(pkg.name)}`}
                  variant={pkg.featured ? "gold" : "primary"}
                  className="w-full"
                >
                  Enquire Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Frequently Asked Questions */}
      <section className="mx-auto max-w-[1520px] px-4 pb-6 sm:px-6 lg:pb-8">
        <div className="rounded-3xl border border-[#EFE4D6] bg-white p-7 shadow-sm lg:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
                Common Questions
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#1C1917] sm:text-3xl">
                Frequently Asked Questions
              </h2>
            </div>
            <Button to="/contact" variant="outline">
              Ask a Question
            </Button>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#EFE4D6] bg-[#FDF8F2] p-5"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-[#6D1221]"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#1C1917]">
                      {faq.q}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#57534E]">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
