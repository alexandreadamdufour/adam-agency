"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/context/lang";

const servicesDropdown = {
  fr: [
    { label: "Stratégie", href: "#services" },
    { label: "Opérations", href: "#services" },
    { label: "Transmission PME", href: "#services" },
  ],
  en: [
    { label: "Strategy", href: "#services" },
    { label: "Operations", href: "#services" },
    { label: "SME Transition", href: "#services" },
  ],
};

export default function Nav() {
  const { lang, t, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    {
      href: "#services",
      label: t.nav.services,
      hasDropdown: true,
    },
    { href: "#apropos", label: t.nav.apropos },
    { href: "#participations", label: t.nav.participations },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5"
          : "bg-[#0a0a0a]/80 backdrop-blur-sm"
      }`}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between gap-8">
        {/* Logo — left */}
        <a
          href="#"
          className="shrink-0 text-sm font-bold tracking-[0.2em] uppercase text-[#f0ede8]"
        >
          ADAM<span className="text-[#3b82f6]">.</span>
        </a>

        {/* Center nav — desktop */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {navLinks.map((l) =>
            l.hasDropdown ? (
              <div
                key={l.href}
                className="relative"
                onMouseEnter={() => setDropdown(true)}
                onMouseLeave={() => setDropdown(false)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-xs tracking-[0.12em] uppercase text-[#f0ede8]/60 hover:text-[#f0ede8] transition-colors duration-200 rounded-md hover:bg-white/5">
                  {l.label}
                  <svg
                    className={`w-3 h-3 transition-transform duration-200 ${dropdown ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {dropdown && (
                    <motion.div
                      className="absolute top-full left-0 mt-1 w-52 bg-[#111] border border-white/8 rounded-lg overflow-hidden shadow-2xl"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                    >
                      {servicesDropdown[lang].map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setDropdown(false)}
                          className="block px-5 py-3 text-xs tracking-[0.1em] uppercase text-[#f0ede8]/50 hover:text-[#f0ede8] hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                        >
                          {item.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-xs tracking-[0.12em] uppercase text-[#f0ede8]/60 hover:text-[#f0ede8] transition-colors duration-200 rounded-md hover:bg-white/5"
              >
                {l.label}
              </a>
            )
          )}
        </nav>

        {/* Right side — lang + CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {/* Language toggle */}
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/25 transition-colors duration-200"
          >
            <span className="text-sm leading-none">{lang === "fr" ? "🇫🇷" : "🇬🇧"}</span>
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#f0ede8]/50 font-medium">
              {lang === "fr" ? "FR" : "EN"}
            </span>
          </button>

          {/* CTA pill */}
          <a
            href="#contact"
            className="px-5 py-2 rounded-full bg-[#3b82f6] hover:bg-[#2563eb] text-white text-xs tracking-[0.12em] uppercase font-semibold transition-colors duration-200 shadow-lg shadow-blue-500/20"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 ml-auto"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span
            className={`block w-6 h-px bg-[#f0ede8] transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#f0ede8] transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#f0ede8] transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden bg-[#0a0a0a] border-t border-white/5"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col px-6 py-6 gap-5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm tracking-[0.15em] uppercase text-[#f0ede8]/60 hover:text-[#f0ede8]"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-4 border-t border-white/8 flex items-center gap-4">
                <button
                  onClick={toggle}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10"
                >
                  <span className="text-sm">{lang === "fr" ? "🇫🇷" : "🇬🇧"}</span>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-[#f0ede8]/50">
                    {lang === "fr" ? "FR" : "EN"}
                  </span>
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="px-5 py-2 rounded-full bg-[#3b82f6] text-white text-xs tracking-[0.12em] uppercase font-semibold"
                >
                  {t.nav.cta}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
