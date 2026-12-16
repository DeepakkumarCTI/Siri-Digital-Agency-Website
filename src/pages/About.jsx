import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import CTASection from "../components/sections/CTASection";

const strengths = [
  "Creative-first thinking",
  "Business-focused approach",
  "Clear communication",
  "Local support in Coimbatore",
];

const steps = [
  ["01", "Understand", "We learn about your business, audience and goals."],
  ["02", "Create", "We shape a digital plan and create the right campaign or website."],
  ["03", "Grow", "We help you build visibility and move towards your business goals."],
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About SIRI | Digital Marketing Agency in Coimbatore</title>
        <meta name="description" content="Learn about SIRI Digital Marketing Agency and our approach to digital advertising and website creation in Coimbatore." />
      </Helmet>
      <PageHero
        eyebrow="A little about us"
        title={<>We make digital<br /><span className="text-[#c5ff4a]">work for you.</span></>}
        description="SIRI is a Coimbatore-based digital marketing agency helping businesses build visibility, connect with customers and grow online."
      />
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-2 lg:items-center lg:px-8">
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#c5ff4a]/15 to-fuchsia-500/10 blur-2xl" />
          <img
            src="/siri-agency-poster.webp"
            alt="SIRI Digital Marketing Agency services and contact information"
            className="relative mx-auto w-full max-w-[480px] rounded-[2rem] border border-white/10 shadow-2xl"
          />
        </motion.div>
        <div>
          <div className="mb-5 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.28em] text-[#c5ff4a]"><span className="h-px w-8 bg-[#c5ff4a]" />Who we are</div>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-[-.05em] sm:text-5xl">Good ideas deserve<br />to be <span className="text-[#c5ff4a]">seen.</span></h2>
          <p className="mt-6 leading-8 text-white/60">We believe every business has a story worth sharing. Our focus is to help you tell that story through thoughtful digital marketing, targeted advertising and purposeful website experiences.</p>
          <p className="mt-4 leading-8 text-white/60">Whether you are starting out or ready for your next stage of growth, we bring creative thinking and practical digital solutions together.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {strengths.map((item) => <div key={item} className="flex items-center gap-3 text-sm font-semibold text-white/80"><CheckCircle2 size={18} className="shrink-0 text-[#c5ff4a]" />{item}</div>)}
          </div>
        </div>
      </section>
      <section className="border-y border-white/10 bg-white/[.025] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Our approach" title="Simple process. Stronger presence." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <div key={number} className="rounded-3xl border border-white/10 p-7">
                <p className="font-display text-4xl font-bold text-[#c5ff4a]">{number}</p>
                <h3 className="mt-7 font-display text-2xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
