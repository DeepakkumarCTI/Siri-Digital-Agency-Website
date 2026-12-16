import { Helmet } from "react-helmet-async";
import { Facebook, Globe2, Instagram, Search, Youtube } from "lucide-react";
import HeroSection from "../components/sections/HeroSection";
import ServicesSection from "../components/sections/ServicesSection";
import CTASection from "../components/sections/CTASection";

const platforms = [
  [Instagram, "Instagram Ads"],
  [Facebook, "Facebook Ads"],
  [Youtube, "YouTube Ads"],
  [Search, "Google Ads"],
  [Globe2, "Website Creation"],
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>SIRI Digital Marketing Agency | Coimbatore</title>
        <meta name="description" content="Grow your business with Instagram Ads, Facebook Ads, YouTube Ads, Google Ads and website creation from SIRI, Coimbatore." />
      </Helmet>
      <HeroSection />
      <section className="border-y border-white/10 bg-white/[.025] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 text-[10px] font-extrabold uppercase tracking-[.22em] text-white/45 sm:justify-between lg:px-8">
          {platforms.map(([Icon, label]) => (
            <span key={label} className="flex items-center gap-2"><Icon size={15} />{label}</span>
          ))}
        </div>
      </section>
      <ServicesSection compact />
      <CTASection />
    </>
  );
}
