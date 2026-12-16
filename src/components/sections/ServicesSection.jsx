import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import ServiceCard from "../common/ServiceCard";
import { services } from "../../data/siteData";

export default function ServicesSection({ compact = false }) {
  const shownServices = compact ? services.slice(0, 3) : services;

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="What we do"
          title={<>Digital solutions for<br /><span className="text-[#c5ff4a]">real-world growth.</span></>}
          description="From getting your name out there to building a website that works hard for your business, we help you make every digital move count."
        />
        <Link to="/catalog" className="mb-1 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#c5ff4a] hover:text-white">
          View all services <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shownServices.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
