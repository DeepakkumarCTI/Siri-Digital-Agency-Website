import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { navigation, siteInfo } from "../../data/siteData";
import SiriLogo from "../common/SiriLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#6D1221]/15 bg-[#4D0B17] text-white">
      <div className="mx-auto grid max-w-[1520px] gap-5 px-4 py-5 sm:px-6 md:grid-cols-[1.3fr_.7fr_1fr] md:gap-10 md:py-8">
        <div>
          <Link to="/" className="inline-block">
            <SiriLogo light />
          </Link>
          <p className="mt-2.5 max-w-xs text-xs leading-5 text-white/75 md:mt-4 md:text-sm md:leading-6">
            Your growth partner for smart digital strategies, creative campaigns, and real results.
          </p>
          <p className="mt-2 text-[11px] font-bold uppercase tracking-[.18em] text-[#E8B86D] md:mt-4 md:text-xs">
            {siteInfo.city}
          </p>
        </div>

        <div>
          <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[.2em] text-[#E8B86D] md:mb-4 md:text-xs">
            Explore
          </h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-white/80 md:flex md:flex-col md:gap-2.5 md:text-sm">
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
          <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[.2em] text-[#E8B86D] md:mb-4 md:text-xs">
            Get in Touch
          </h4>
          <a
            href={`tel:${siteInfo.phoneLink}`}
            className="flex items-center gap-2 text-xs font-semibold text-white transition hover:text-[#E8B86D] md:gap-2.5 md:text-sm"
          >
            <Phone size={14} className="text-[#E8B86D]" /> {siteInfo.phone}
          </a>
          <a
            href={`mailto:${siteInfo.email}`}
            className="mt-1.5 flex items-center gap-2 text-xs text-white/85 transition hover:text-[#E8B86D] md:mt-2.5 md:gap-2.5 md:text-sm"
          >
            <Mail size={14} className="text-[#E8B86D]" /> {siteInfo.email}
          </a>
          <p className="mt-2 flex max-w-xs gap-2 text-[11px] leading-4 text-white/75 md:mt-3 md:gap-2.5 md:text-xs md:leading-5">
            <MapPin size={14} className="mt-0.5 shrink-0 text-[#E8B86D]" />
            {siteInfo.address}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-3 text-[11px] text-white/60 md:py-4 md:text-xs">
        <div className="mx-auto flex max-w-[1520px] flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} SIRI Digital Marketing Agency. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="transition hover:text-[#E8B86D]">
              Privacy Policy
            </Link>
            <span className="text-white/30">·</span>
            <Link to="/terms-and-conditions" className="transition hover:text-[#E8B86D]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
