import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { navigation } from "../../data/siteData";
import SiriLogo from "../common/SiriLogo";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFE4D6] bg-[#FDF8F2]/92 shadow-[0_4px_20px_-10px_rgba(109,18,33,0.1)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1520px] items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" onClick={() => setMenuOpen(false)} className="shrink-0">
          <SiriLogo />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-7">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#6D1221]"
                      : "text-[#44403C] hover:text-[#6D1221]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navActiveLine"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#6D1221]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#6D1221] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#530D19] hover:shadow-md"
          >
            Get Started <ArrowRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-1.5 text-[#1C1917] transition hover:bg-[#EFE4D6]/60 md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#EFE4D6] bg-[#FAF2E8] px-5 md:hidden"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block border-b border-[#EFE4D6] py-3.5 text-sm font-semibold ${
                    isActive ? "text-[#6D1221]" : "text-[#44403C]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="my-4 flex items-center justify-center gap-2 rounded-full bg-[#6D1221] py-3 text-sm font-semibold text-white"
            >
              Get Started <ArrowRight size={15} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
