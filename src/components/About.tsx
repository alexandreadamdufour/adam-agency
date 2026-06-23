"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/lang";

export default function About() {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="apropos" ref={ref} className="py-32 md:py-48 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          className="text-xs tracking-[0.3em] uppercase text-[#c8b89a] mb-20"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {t.about.label}
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <div>
            <div className="overflow-hidden">
              <motion.h2
                className="text-[clamp(2.5rem,6vw,6rem)] font-bold tracking-tighter leading-[0.9] text-[#f0ede8]"
                initial={{ y: "100%" }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {t.about.line1}
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                className="text-[clamp(2.5rem,6vw,6rem)] font-bold tracking-tighter leading-[0.9] text-[#f0ede8]/20 italic"
                initial={{ y: "100%" }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                {t.about.line2}
              </motion.h2>
            </div>

            <motion.p
              className="mt-10 text-sm leading-8 text-[#f0ede8]/40 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {t.about.bio1}
            </motion.p>
            <motion.p
              className="mt-6 text-sm leading-8 text-[#f0ede8]/40 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              {t.about.bio2}
            </motion.p>

            <motion.blockquote
              className="mt-10 border-l-2 border-[#c8b89a]/40 pl-6 text-sm leading-8 text-[#f0ede8]/60 max-w-md italic"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.65 }}
            >
              {t.about.manifesto}
            </motion.blockquote>
          </div>

          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="relative pl-6 border-l border-white/8">
              {t.about.timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className="mb-10 last:mb-0"
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                >
                  <span className="text-xs tracking-[0.2em] text-[#c8b89a]">{item.year}</span>
                  <p className="mt-1 text-sm text-[#f0ede8]/60">{item.event}</p>
                </motion.div>
              ))}
              <motion.div
                className="absolute left-0 top-0 w-px bg-[#c8b89a]/30"
                initial={{ height: 0 }}
                animate={inView ? { height: "100%" } : {}}
                transition={{ duration: 1.2, delay: 0.7, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
