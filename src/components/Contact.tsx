"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/lang";

export default function Contact() {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const f = t.contact.form;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("sent");
  }

  return (
    <section id="contact" ref={ref} className="py-32 md:py-48 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          className="text-xs tracking-[0.3em] uppercase text-[#c8b89a] mb-20"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {t.contact.label}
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
                {t.contact.headline}
              </motion.h2>
            </div>
            <motion.p
              className="mt-10 text-sm leading-8 text-[#f0ede8]/40 max-w-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {t.contact.sub}
            </motion.p>
            <motion.div
              className="mt-12 space-y-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a
                href="mailto:contact@adamagency.fr"
                className="block text-sm text-[#f0ede8]/50 hover:text-[#3b82f6] transition-colors tracking-wide"
              >
                contact@adamagency.fr
              </a>
              <p className="text-sm text-[#f0ede8]/30 tracking-wide">{t.contact.location}</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {status === "sent" ? (
              <div className="h-full flex items-center">
                <div>
                  <p className="text-2xl font-bold tracking-tight text-[#f0ede8]">{f.successTitle}</p>
                  <p className="mt-3 text-sm text-[#f0ede8]/40">{f.successSub}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { name: "name", label: f.name, type: "text", placeholder: f.namePlaceholder },
                  { name: "email", label: f.email, type: "email", placeholder: f.emailPlaceholder },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs tracking-[0.2em] uppercase text-[#f0ede8]/30 mb-3">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      required
                      placeholder={field.placeholder}
                      className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-[#f0ede8] placeholder:text-[#f0ede8]/20 focus:outline-none focus:border-[#3b82f6] transition-colors duration-300"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-[#f0ede8]/30 mb-3">
                    {f.message}
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder={f.messagePlaceholder}
                    className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-[#f0ede8] placeholder:text-[#f0ede8]/20 focus:outline-none focus:border-[#3b82f6] transition-colors duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-4 group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm tracking-[0.12em] uppercase font-semibold transition-colors duration-200 disabled:opacity-50 shadow-lg shadow-blue-500/20"
                >
                  {status === "sending" ? f.sending : f.send}
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
