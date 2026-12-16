import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BarChart3,
  Clock,
  Instagram,
  Monitor,
  Rocket,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import HeroSection from "../components/sections/HeroSection";
import ServiceCard from "../components/common/ServiceCard";
import Button from "../components/common/Button";
import { services } from "../data/siteData";

const highlights = [
  {
    icon: Instagram,
    label: "Social Media Marketing",
    desc: "Engaging Instagram & Facebook campaigns that convert.",
  },
  {
    icon: SearchCheck,
    label: "Search Engine Optimization",
    desc: "Get discovered by customers actively searching for you.",
  },
  {
    icon: Monitor,
    label: "Website Development",
    desc: "Fast, mobile-first websites built to drive enquiries.",
  },
  {
    icon: Rocket,
    label: "Brand Growth",
    desc: "Consistent creative strategy that scales your reach.",
  },
];

const metrics = [
  { icon: BarChart3, value: "250+", label: "Campaigns Managed" },
  { icon: Award, value: "3.5x", label: "Average ROAS Focus" },
  { icon: ShieldCheck, value: "100%", label: "Transparent Reporting" },
  { icon: Clock, value: "24/7", label: "Dedicated Support" },
];

const steps = [
  {
    num: "01",
    title: "Discover & Audit",
    text: "We study your business, competitors, and target customers in detail.",
  },
  {
    num: "02",
    title: "Strategize & Launch",
    text: "We craft compelling ad creatives, landing pages, and targeted campaigns.",
  },
  {
    num: "03",
    title: "Optimize & Scale",
    text: "We track real-time performance and scale what brings the best ROI.",
  },
];

export default function Home() {
  const featuredServices = services.slice(0, 3);

  return (
    <>
      <Helmet>
        <title>SIRI Digital Marketing Agency | Coimbatore</title>
        <meta
          name="description"
          content="Grow your business with Instagram Ads, Facebook Ads, YouTube Ads, Google Ads and website creation from SIRI, Coimbatore."
        />
      </Helmet>

      <HeroSection />

      {/* Section 1: 4-column feature strip */}
      <section className="mx-auto max-w-[1520px] px-4 pb-12 pt-2 sm:px-6">
        <div className="grid divide-y divide-[#E7D8C6] rounded-2xl border border-[#EFE4D6] bg-[#F8EFE4]/90 shadow-sm sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center px-6 py-7 text-center transition hover:bg-white/70"
            >
              <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-[#6D1221]/10 text-[#6D1221]">
                <Icon size={22} strokeWidth={2} />
              </div>
              <p className="text-sm font-bold text-[#1C1917]">{label}</p>
              <p className="mt-1 text-xs leading-5 text-[#57534E]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Featured Services */}
      <section className="mx-auto max-w-[1520px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
              <span>What We Do</span>
              <span className="h-[1px] w-14 bg-[#C89B7B]" />
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1917] sm:text-4xl">
              Digital Solutions Built for Real Growth
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#6D1221] transition hover:translate-x-0.5 hover:text-[#530D19]"
          >
            View All Services <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* Section 3: Agency Impact & Metrics */}
      <section className="border-y border-[#EFE4D6] bg-[#F8EFE4]/70 py-14">
        <div className="mx-auto max-w-[1520px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
                <span>Why SIRI</span>
                <span className="h-[1px] w-14 bg-[#C89B7B]" />
              </div>
              <h2 className="font-display text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl">
                Results You Can Measure, Creative You Can Trust
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#57534E] sm:text-base">
                Based in Gandhipuram, Coimbatore, we combine local market
                insights with modern performance marketing to help growing
                businesses turn attention into loyal customers.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[#EFE4D6] bg-white p-5 text-center shadow-sm"
                >
                  <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-[#6D1221]/10 text-[#6D1221]">
                    <Icon size={20} />
                  </div>
                  <p className="font-accent text-2xl font-bold text-[#6D1221]">
                    {value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#57534E]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How We Work + CTA Banner */}
      <section className="mx-auto max-w-[1520px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9A5B3C]">
            Simple Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
            How We Grow Your Brand
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-[#EFE4D6] bg-white p-7 shadow-sm"
            >
              <span className="font-accent text-3xl font-bold text-[#D99B38]">
                {step.num}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#1C1917]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#57534E]">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#7A1829] via-[#6D1221] to-[#4A0B16] p-8 text-white shadow-xl md:flex-row md:items-center lg:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#E8B86D]">
              Ready to Scale?
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Let’s Build Your Next Winning Campaign
            </h3>
            <p className="mt-2 max-w-xl text-sm text-white/80">
              Talk to our Coimbatore team today for a tailored digital marketing
              or website plan.
            </p>
          </div>
          <Button to="/contact" variant="gold" className="shrink-0">
            Get Started
          </Button>
        </div>
      </section>
    </>
  );
}
