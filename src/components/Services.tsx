"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/lang";

export default function Services() {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="services" ref={ref} className="py-32 md:py-48 max-w-7xl mx-auto px-6 md:px-12">
      <motion.p
        className="text-xs tracking-[0.3em] uppercase text-[#c8b89a] mb-20"
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {t.services.label}
      </motion.p>

      <div className="grid md:grid-cols-3 gap-0 border-t border-white/8">
        {t.services.items.map((s, i) => (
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
            <p className="mt-6 text-sm leading-7 text-[#f0ede8]/40">{s.description}</p>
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
