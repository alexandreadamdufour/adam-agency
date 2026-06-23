"use client";

import { createContext, useContext, useState } from "react";

type Lang = "fr" | "en";

const translations = {
  fr: {
    nav: {
      services: "Services",
      apropos: "À propos",
      contact: "Contact",
      cta: "Contactez-nous",
    },
    hero: {
      eyebrow: "Stratégie · Opérations · Transmission",
      line1: "L'opérateur que les dirigeants",
      line2: "appellent quand ça compte.",
      sub: "Fondateur-cédant. Je sais ce que coûte une transmission ratée — et comment l'éviter.",
      cta: "Prendre contact",
      discover: "Découvrir",
    },
    services: {
      label: "Ce que nous faisons",
      items: [
        {
          number: "01",
          title: "Stratégie",
          description:
            "Diagnostic, repositionnement et plan de croissance pour dirigeants de PME. Clarifier les priorités, aligner l'organisation, accélérer l'exécution.",
          tags: ["Diagnostic", "Repositionnement", "Croissance"],
        },
        {
          number: "02",
          title: "Opérations",
          description:
            "Structuration, recrutements clés et pilotage de transition. Intervenir là où ça bloque, sans attendre.",
          tags: ["Structuration", "Recrutement", "Transition"],
        },
        {
          number: "03",
          title: "Transmission",
          description:
            "Des deux côtés de la table. Accompagnement des cédants dans la préparation de leur sortie — valorisation, structuration, timing. Et des repreneurs dans la structuration de leur reprise — due diligence opérationnelle, 100 premiers jours, intégration.",
          tags: ["Cession", "Valorisation", "Reprise"],
        },
      ],
    },
    about: {
      label: "Le fondateur",
      line1: "Alexandre",
      line2: "Dufour",
      bio1: "Entrepreneur et dirigeant-cédant, Alexandre Dufour a fondé et développé Côtelé Paris pendant dix ans avant de réaliser son exit en 2025. Cette expérience de bout-en-bout — de l'idée à la transmission — est au cœur de l'approche d'ADAM AGENCY.",
      bio2: "Il accompagne aujourd'hui d'autres dirigeants avec la même exigence opérationnelle, en investissant également dans des sociétés early-stage à fort potentiel.",
      manifesto:
        "La transmission des PME françaises est la grande question industrielle de la décennie. 700 000 entreprises à transmettre d'ici 2035. Des milliers de savoir-faire qui disparaissent faute de repreneur ou de préparation. J'ai vécu cette transition de l'intérieur. ADAM AGENCY existe pour que ces passages se fassent bien.",
      timeline: [
        { year: "2015", event: "Fondation de Côtelé Paris" },
        { year: "2018", event: "Développement retail & e-commerce" },
        { year: "2022", event: "Accélération internationale" },
        { year: "2025", event: "Exit — fondation d'ADAM AGENCY" },
      ],
    },
    press: {
      label: "Ils en parlent",
      outlets: ["BFM Business", "France Inter", "Les Échos", "Institut Sapiens"],
    },
    contact: {
      label: "Contact",
      headline: "Parlons-en.",
      sub: "Vous êtes dirigeant, fondateur ou investisseur ? Échangeons sur vos enjeux stratégiques et vos projets de transition.",
      location: "Paris, France",
      form: {
        name: "Nom",
        namePlaceholder: "Alexandre Dufour",
        email: "Email",
        emailPlaceholder: "contact@exemple.fr",
        message: "Message",
        messagePlaceholder: "Décrivez votre projet...",
        send: "Envoyer",
        sending: "Envoi...",
        successTitle: "Message envoyé.",
        successSub: "Nous reviendrons vers vous rapidement.",
      },
    },
  },
  en: {
    nav: {
      services: "Services",
      apropos: "About",
      contact: "Contact",
      cta: "Get in touch",
    },
    hero: {
      eyebrow: "Strategy · Operations · Transition",
      line1: "The operator founders call",
      line2: "when it matters.",
      sub: "Founder and exitor. I know what a failed transition costs — and how to avoid it.",
      cta: "Get in touch",
      discover: "Explore",
    },
    services: {
      label: "What we do",
      items: [
        {
          number: "01",
          title: "Strategy",
          description:
            "Diagnosis, repositioning, and growth plan for SME executives. Clarify priorities, align the organisation, accelerate execution.",
          tags: ["Diagnosis", "Repositioning", "Growth"],
        },
        {
          number: "02",
          title: "Operations",
          description:
            "Structuring, key hires, and transition management. Step in where things are blocked — without delay.",
          tags: ["Structuring", "Hiring", "Transition"],
        },
        {
          number: "03",
          title: "Transition",
          description:
            "On both sides of the table. Supporting sellers through their exit — valuation, structuring, timing. And buyers through their acquisition — operational due diligence, first 100 days, integration.",
          tags: ["Exit", "Valuation", "Acquisition"],
        },
      ],
    },
    about: {
      label: "The founder",
      line1: "Alexandre",
      line2: "Dufour",
      bio1: "Entrepreneur and exiting founder, Alexandre Dufour built and scaled Côtelé Paris over ten years before completing his exit in 2025. This end-to-end experience — from idea to transaction — is at the heart of ADAM AGENCY's approach.",
      bio2: "He now works with other executives with the same operational rigour, while also investing in high-potential early-stage companies.",
      manifesto:
        "The transmission of French SMEs is the defining industrial challenge of the decade. 700,000 businesses to transfer by 2035. Thousands of skills and know-how lost for want of a buyer or preparation. I lived this transition from the inside. ADAM AGENCY exists to make sure these handovers happen well.",
      timeline: [
        { year: "2015", event: "Founded Côtelé Paris" },
        { year: "2018", event: "Retail & e-commerce development" },
        { year: "2022", event: "International expansion" },
        { year: "2025", event: "Exit — founding of ADAM AGENCY" },
      ],
    },
    press: {
      label: "As seen in",
      outlets: ["BFM Business", "France Inter", "Les Échos", "Institut Sapiens"],
    },
    contact: {
      label: "Contact",
      headline: "Let's talk.",
      sub: "Are you a founder, executive, or investor? Let's discuss your strategic challenges and transition projects.",
      location: "Paris, France",
      form: {
        name: "Name",
        namePlaceholder: "Alexandre Dufour",
        email: "Email",
        emailPlaceholder: "hello@example.com",
        message: "Message",
        messagePlaceholder: "Describe your project...",
        send: "Send",
        sending: "Sending...",
        successTitle: "Message sent.",
        successSub: "We'll get back to you shortly.",
      },
    },
  },
} as const;

export type Translations = {
  nav: { services: string; apropos: string; contact: string; cta: string };
  hero: { eyebrow: string; line1: string; line2: string; sub: string; cta: string; discover: string };
  services: { label: string; items: { number: string; title: string; description: string; tags: string[] }[] };
  about: { label: string; line1: string; line2: string; bio1: string; bio2: string; manifesto: string; timeline: { year: string; event: string }[] };
  press: { label: string; outlets: string[] };
  contact: { label: string; headline: string; sub: string; location: string; form: { name: string; namePlaceholder: string; email: string; emailPlaceholder: string; message: string; messagePlaceholder: string; send: string; sending: string; successTitle: string; successSub: string } };
};

interface LangContextValue {
  lang: Lang;
  t: Translations;
  toggle: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");
  const toggle = () => setLang((l) => (l === "fr" ? "en" : "fr"));
  return (
    <LangContext.Provider value={{ lang, t: translations[lang] as unknown as Translations, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
