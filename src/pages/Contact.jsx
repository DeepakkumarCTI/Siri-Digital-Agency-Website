import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import { services, siteInfo } from "../data/siteData";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Instagram Ads",
    message: "",
  });
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const requestedService = searchParams.get("service");
    if (requestedService && services.some((service) => service.title === requestedService)) {
      setForm((current) => ({ ...current, service: requestedService }));
    }
  }, [searchParams]);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      "Hi SIRI!",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Message: ${form.message || "I would like to know more."}`,
    ].join("\n");
    window.open(
      `https://wa.me/${siteInfo.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpened(true);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#080f35] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#c5ff4a]";

  return (
    <>
      <Helmet>
        <title>Contact SIRI | Digital Marketing Agency Coimbatore</title>
        <meta name="description" content="Contact SIRI Digital Marketing Agency in Gandhipuram, Coimbatore for digital advertising and website creation." />
      </Helmet>
      <PageHero
        eyebrow="Let’s talk"
        title={<>Your next big<br /><span className="text-[#c5ff4a]">idea starts here.</span></>}
        description="Have a project in mind or want to know which service is right for your business? Send us a message."
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div>
          <div className="mb-5 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.28em] text-[#c5ff4a]"><span className="h-px w-8 bg-[#c5ff4a]" />Contact details</div>
          <h2 className="font-display text-3xl font-bold tracking-[-.04em]">Let’s create something<br />worth talking about.</h2>
          <p className="mt-5 max-w-sm leading-7 text-white/55">Reach out to us directly or fill in the form. We’ll connect with you on WhatsApp.</p>
          <div className="mt-10 space-y-6">
            <a href={`tel:${siteInfo.phoneLink}`} className="group flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#c5ff4a]"><Phone /></span>
              <span><small className="block text-xs text-white/40">Call us</small><b className="mt-1 block group-hover:text-[#c5ff4a]">{siteInfo.phone}</b></span>
            </a>
            <a href={`https://wa.me/${siteInfo.whatsapp}`} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#c5ff4a]"><MessageCircle /></span>
              <span><small className="block text-xs text-white/40">WhatsApp</small><b className="mt-1 block group-hover:text-[#c5ff4a]">Chat with our team</b></span>
            </a>
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#c5ff4a]"><MapPin /></span>
              <span><small className="block text-xs text-white/40">Visit us</small><b className="mt-1 block max-w-xs text-sm leading-6">{siteInfo.address}</b></span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-white/[.045] p-6 sm:p-9">
          <div className="mb-8 flex items-center justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#c5ff4a]">Project enquiry</p><h3 className="mt-2 font-display text-2xl font-bold">Tell us what you need.</h3></div>
            <Send className="text-[#c5ff4a]" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-bold text-white/65">Your name
              <input required name="name" value={form.name} onChange={updateField} placeholder="Enter your name" className={inputClass} />
            </label>
            <label className="text-xs font-bold text-white/65">Phone number
              <input required name="phone" type="tel" pattern="[0-9+() -]{8,18}" value={form.phone} onChange={updateField} placeholder="Enter phone number" className={inputClass} />
            </label>
          </div>
          <label className="mt-5 block text-xs font-bold text-white/65">Service interested in
            <select name="service" value={form.service} onChange={updateField} className={inputClass}>
              {services.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}
            </select>
          </label>
          <label className="mt-5 block text-xs font-bold text-white/65">Your message
            <textarea name="message" rows="4" value={form.message} onChange={updateField} placeholder="Tell us a little about your project..." className={`${inputClass} resize-none`} />
          </label>
          <button type="submit" className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#c5ff4a] px-6 py-4 text-sm font-extrabold text-[#101a3e] transition hover:-translate-y-1 hover:bg-white">
            Send enquiry on WhatsApp <Send size={17} />
          </button>
          {opened && <p className="mt-4 text-center text-xs text-[#c5ff4a]">Your WhatsApp enquiry has been opened in a new tab.</p>}
          <p className="mt-4 text-center text-[11px] leading-5 text-white/35">Submitting this form opens WhatsApp with your details. It does not save information on this website.</p>
        </form>
      </section>
    </>
  );
}
