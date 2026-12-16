import { Helmet } from "react-helmet-async";
import PageHero from "../components/common/PageHero";
import ServiceCard from "../components/common/ServiceCard";
import SectionHeading from "../components/common/SectionHeading";
import CTASection from "../components/sections/CTASection";
import { services } from "../data/siteData";

export default function Catalog() {
  return (
    <>
      <Helmet>
        <title>Our Services | SIRI Digital Marketing Agency</title>
        <meta name="description" content="Explore Instagram Ads, Facebook Ads, YouTube Ads, Google Ads and website creation services from SIRI." />
      </Helmet>
      <PageHero
        eyebrow="Our catalog"
        title={<>Services built<br />for <span className="text-[#c5ff4a]">your next step.</span></>}
        description="Explore the digital marketing and website services available from SIRI. Tell us what you want to achieve and we’ll help you find the right starting point."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Explore our services"
          title="Pick your growth tool."
          description="Practical digital services designed to help your brand get discovered and remembered."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => <ServiceCard key={service.id} service={service} index={index} />)}
        </div>
      </section>
      <CTASection />
    </>
  );
}
