"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Stratégie",
    description:
      "Diagnostic, positionnement et feuille de route. Nous travaillons avec les dirigeants pour clarifier la vision, aligner les équipes et définir les priorités qui créent de la valeur.",
    tags: ["Diagnostic", "Vision", "Roadmap"],
  },
  {
    number: "02",
    title: "Opérations",
    description:
      "Exécution et transformation. Structure organisationnelle, processus, pilotage de la performance — nous intervenons au cœur des opérations pour accélérer la mise en œuvre.",
    tags: ["Organisation", "Performance", "Transformation"],
  },
  {
    number: "03",
    title: "Transmission PME",
    description:
      "Accompagnement des dirigeants-cédants tout au long du processus de cession : préparation, valorisation, structuration et accompagnement post-transmission.",
    tags: ["Cession", "Valorisation", "Transition"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="services" ref={ref} className="py-32 md:py-48 max-w-7xl mx-auto px-6 md:px-12">
      {/* Section label */}
      <motion.p
        className="text-xs tracking-[0.3em] uppercase text-[#c8b89a] mb-20"
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Ce que nous faisons
      </motion.p>

      <div className="grid md:grid-cols-3 gap-0 border-t border-white/8">
        {services.map((s, i) => (
          <motion.div
            key={s.number}
            className="group border-b md:border-b-0 md:border-r border-white/8 last:border-r-0 py-12 md:py-16 md:px-10 first:pl-0 last:pr-0"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs text-[#f0ede8]/20 tracking-[0.2em]">{s.number}</span>
            <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tighter text-[#f0ede8] group-hover:text-[#c8b89a] transition-colors duration-500">
              {s.title}
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#f0ede8]/40">
              {s.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {s.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] tracking-[0.15em] uppercase text-[#c8b89a]/60 border border-[#c8b89a]/20 px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
