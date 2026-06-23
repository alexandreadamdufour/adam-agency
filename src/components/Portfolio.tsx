"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const companies = [
  {
    name: "Entreprise I",
    sector: "Tech B2B",
    stage: "Seed",
    description: "SaaS vertical pour les PME industrielles.",
  },
  {
    name: "Entreprise II",
    sector: "Retail",
    stage: "Série A",
    description: "Marque DTC positionnée sur l'artisanat français.",
  },
  {
    name: "Entreprise III",
    sector: "Fintech",
    stage: "Pre-seed",
    description: "Outils de pilotage financier pour dirigeants-cédants.",
  },
  {
    name: "Entreprise IV",
    sector: "EdTech",
    stage: "Seed",
    description: "Formation accélérée pour la transmission d'entreprise.",
  },
  {
    name: "Entreprise V",
    sector: "Marketplace",
    stage: "Seed",
    description: "Mise en relation dirigeants et repreneurs qualifiés.",
  },
  {
    name: "Entreprise VI",
    sector: "PropTech",
    stage: "Pre-seed",
    description: "Optimisation du patrimoine professionnel des cédants.",
  },
];

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="participations" ref={ref} className="py-32 md:py-48 max-w-7xl mx-auto px-6 md:px-12">
      <motion.p
        className="text-xs tracking-[0.3em] uppercase text-[#c8b89a] mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Participations
      </motion.p>

      <div className="overflow-hidden mb-20">
        <motion.h2
          className="text-[clamp(2rem,5vw,5rem)] font-bold tracking-tighter leading-[0.9] text-[#f0ede8]"
          initial={{ y: "100%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          6 sociétés early-stage.
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
        {companies.map((c, i) => (
          <motion.div
            key={c.name}
            className="group bg-[#0a0a0a] p-8 md:p-10 hover:bg-[#111] transition-colors duration-300 cursor-default"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between mb-6">
              <span className="text-xs tracking-[0.2em] text-[#f0ede8]/20">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#c8b89a]/60 border border-[#c8b89a]/20 px-2 py-0.5">
                {c.stage}
              </span>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-[#f0ede8] group-hover:text-[#c8b89a] transition-colors duration-300">
              {c.name}
            </h3>
            <p className="mt-1 text-xs tracking-[0.1em] text-[#f0ede8]/30 uppercase">{c.sector}</p>
            <p className="mt-4 text-sm text-[#f0ede8]/40 leading-6">{c.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
