import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { navigation, siteInfo } from "../../data/siteData";
import SiriLogo from "../common/SiriLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#6D1221]/15 bg-[#4D0B17] text-white">
      <div className="mx-auto grid max-w-[1520px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_.7fr_1fr]">
        <div>
          <Link to="/" className="inline-block">
            <SiriLogo light />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">
            Your growth partner for smart digital strategies, creative campaigns, and real results.
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[.18em] text-[#E8B86D]">
            {siteInfo.city}
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-[#E8B86D]">
            Explore
          </h4>
          <div className="flex flex-col gap-2.5 text-sm text-white/80">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="transition hover:text-[#E8B86D]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-[#E8B86D]">
            Get in Touch
          </h4>
          <a
            href={`tel:${siteInfo.phoneLink}`}
            className="flex items-center gap-2.5 text-sm font-semibold text-white transition hover:text-[#E8B86D]"
          >
            <Phone size={15} className="text-[#E8B86D]" /> {siteInfo.phone}
          </a>
          <a
            href={`mailto:${siteInfo.email}`}
            className="mt-2.5 flex items-center gap-2.5 text-sm text-white/85 transition hover:text-[#E8B86D]"
          >
            <Mail size={15} className="text-[#E8B86D]" /> {siteInfo.email}
          </a>
          <p className="mt-3 flex max-w-xs gap-2.5 text-xs leading-5 text-white/75">
            <MapPin size={15} className="mt-0.5 shrink-0 text-[#E8B86D]" />
            {siteInfo.address}
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#E8B86D] transition hover:underline"
          >
            Contact Us <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} SIRI Digital Marketing Agency. All rights reserved.
      </div>
    </footer>
  );
}
