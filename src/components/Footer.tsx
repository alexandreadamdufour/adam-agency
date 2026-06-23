"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <p className="text-xs tracking-[0.2em] uppercase text-[#f0ede8]/20">
          ADAM AGENCY<span className="text-[#c8b89a]">.</span>
        </p>
        <div className="flex gap-8">
          {[
            { href: "#services", label: "Services" },
            { href: "#apropos", label: "À propos" },
            { href: "#participations", label: "Participations" },
            { href: "#contact", label: "Contact" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-[0.15em] uppercase text-[#f0ede8]/20 hover:text-[#f0ede8]/50 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <p className="text-xs text-[#f0ede8]/15">
          © {new Date().getFullYear()} adamagency.fr
        </p>
      </div>
    </footer>
  );
}
