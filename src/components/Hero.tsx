"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Subtle gradient circle */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#c8b89a]/4 blur-[120px]" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-32"
      >
        {/* Eyebrow */}
        <motion.p
          className="text-xs tracking-[0.3em] uppercase text-[#c8b89a] mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Stratégie · Opérations · Transmission
        </motion.p>

        {/* Main headline */}
        <div className="overflow-hidden">
          <motion.h1
            className="text-[clamp(3rem,10vw,10rem)] font-bold leading-[0.9] tracking-tighter text-[#f0ede8]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            Créer
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            className="text-[clamp(3rem,10vw,10rem)] font-bold leading-[0.9] tracking-tighter text-[#f0ede8]/20 italic"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          >
            de la valeur.
          </motion.h1>
        </div>

        {/* Sub */}
        <motion.p
          className="mt-12 max-w-xl text-base md:text-lg text-[#f0ede8]/40 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          ADAM AGENCY accompagne les dirigeants et fondateurs dans leurs transitions
          stratégiques — de la croissance à la cession.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="mt-14 flex items-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 text-sm tracking-[0.15em] uppercase text-[#f0ede8] border border-[#f0ede8]/20 px-8 py-4 hover:border-[#c8b89a] hover:text-[#c8b89a] transition-colors duration-300"
          >
            Prendre contact
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#services"
            className="text-xs tracking-[0.15em] uppercase text-[#f0ede8]/40 hover:text-[#f0ede8]/70 transition-colors"
          >
            Découvrir
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 right-12 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#f0ede8]/20 rotate-90 origin-center translate-y-6">
          Scroll
        </span>
        <motion.div
          className="w-px h-16 bg-gradient-to-b from-[#f0ede8]/0 to-[#f0ede8]/20"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}
