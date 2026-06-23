"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/lang";

export default function Press() {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-20 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-20">
          <motion.p
            className="shrink-0 text-xs tracking-[0.3em] uppercase text-[#f0ede8]/25"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            {t.press.label}
          </motion.p>

          <div className="flex flex-wrap items-center gap-10 md:gap-16">
            {t.press.outlets.map((outlet, i) => (
              <motion.span
                key={outlet}
                className="text-sm md:text-base font-semibold tracking-tight text-[#f0ede8]/20 hover:text-[#f0ede8]/50 transition-colors duration-300 cursor-default select-none"
                initial={{ opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {outlet}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
