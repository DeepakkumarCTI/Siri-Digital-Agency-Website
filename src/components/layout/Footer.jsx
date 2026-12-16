import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { navigation, siteInfo } from "../../data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060b28]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-[1.3fr_.7fr_1fr] lg:px-8">
        <div>
          <Link to="/" className="font-display text-3xl font-bold">
            SIRI<span className="text-[#c5ff4a]">.</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/45">
            Digital marketing and website solutions to help your business get noticed.
          </p>
          <p className="mt-5 text-xs font-bold uppercase tracking-[.18em] text-[#c5ff4a]">
            At your doorstep · Coimbatore
          </p>
        </div>

        <div>
          <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[.2em] text-white/40">
            Explore
          </h4>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            {navigation.map((item) => (
              <Link key={item.path} to={item.path} className="hover:text-[#c5ff4a]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[.2em] text-white/40">
            Get in touch
          </h4>
          <a
            href={`tel:${siteInfo.phoneLink}`}
            className="flex items-center gap-2 text-lg font-bold hover:text-[#c5ff4a]"
          >
            <Phone size={17} /> {siteInfo.phone}
          </a>
          <p className="mt-4 flex max-w-xs gap-2 text-sm leading-6 text-white/45">
            <MapPin size={17} className="mt-1 shrink-0" />
            {siteInfo.address}
          </p>
          <a
            href={`https://wa.me/${siteInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#c5ff4a]"
          >
            Message on WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/35">
        © {new Date().getFullYear()} SIRI Digital Marketing Agency. All rights reserved.
      </div>
    </footer>
  );
}
