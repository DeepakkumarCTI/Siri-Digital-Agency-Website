import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, siteInfo } from "../../data/siteData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition hover:text-[#c5ff4a] ${
      isActive ? "text-[#c5ff4a]" : "text-white/70"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/[.08] bg-[#080f35]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
        >
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#c5ff4a] font-display text-xl font-black text-[#101a3e] transition group-hover:rotate-[-8deg]">
            S
          </div>
          <div>
            <div className="font-display text-xl font-bold tracking-tight">
              SIRI<span className="text-[#c5ff4a]">.</span>
            </div>
            <div className="text-[9px] font-bold uppercase tracking-[.2em] text-white/45">
              Digital agency
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a
          href={`https://wa.me/${siteInfo.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[#c5ff4a] px-5 py-3 text-sm font-extrabold text-[#101a3e] transition hover:-translate-y-1 hover:bg-white md:flex"
        >
          Let’s talk <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0c1642] px-5 md:hidden"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-white/10 py-4 text-sm font-semibold text-white/80"
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={`https://wa.me/${siteInfo.whatsapp}`}
              className="my-4 flex justify-center rounded-full bg-[#c5ff4a] py-3 font-bold text-[#101a3e]"
            >
              WhatsApp us
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
