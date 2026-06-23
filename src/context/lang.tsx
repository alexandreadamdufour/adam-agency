"use client";

import { createContext, useContext, useState } from "react";

type Lang = "fr" | "en";

const translations = {
  fr: {
    nav: {
      services: "Services",
      apropos: "À propos",
      participations: "Participations",
      contact: "Contact",
      cta: "Contactez-nous",
    },
    hero: {
      eyebrow: "Stratégie · Opérations · Transmission",
      line1: "Créer",
      line2: "de la valeur.",
      sub: "ADAM AGENCY accompagne les dirigeants et fondateurs dans leurs transitions stratégiques — de la croissance à la cession.",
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
      ],
    },
    about: {
      label: "Le fondateur",
      line1: "Alexandre",
      line2: "Dufour",
      bio1: "Entrepreneur et dirigeant-cédant, Alexandre Dufour a fondé et développé Côtelé Paris pendant dix ans avant de réaliser son exit en 2025. Cette expérience de bout-en-bout — de l'idée à la transmission — est au cœur de l'approche d'ADAM AGENCY.",
      bio2: "Il accompagne aujourd'hui d'autres dirigeants avec la même exigence opérationnelle, en investissant également dans des sociétés early-stage à fort potentiel.",
      timeline: [
        { year: "2015", event: "Fondation de Côtelé Paris" },
        { year: "2018", event: "Développement retail & e-commerce" },
        { year: "2022", event: "Accélération internationale" },
        { year: "2025", event: "Exit — fondation d'ADAM AGENCY" },
      ],
    },
    portfolio: {
      label: "Participations",
      headline: "6 sociétés early-stage.",
      companies: [
        { name: "Entreprise I", sector: "Tech B2B", stage: "Seed", description: "SaaS vertical pour les PME industrielles." },
        { name: "Entreprise II", sector: "Retail", stage: "Série A", description: "Marque DTC positionnée sur l'artisanat français." },
        { name: "Entreprise III", sector: "Fintech", stage: "Pre-seed", description: "Outils de pilotage financier pour dirigeants-cédants." },
        { name: "Entreprise IV", sector: "EdTech", stage: "Seed", description: "Formation accélérée pour la transmission d'entreprise." },
        { name: "Entreprise V", sector: "Marketplace", stage: "Seed", description: "Mise en relation dirigeants et repreneurs qualifiés." },
        { name: "Entreprise VI", sector: "PropTech", stage: "Pre-seed", description: "Optimisation du patrimoine professionnel des cédants." },
      ],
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
      participations: "Portfolio",
      contact: "Contact",
      cta: "Get in touch",
    },
    hero: {
      eyebrow: "Strategy · Operations · Transition",
      line1: "Creating",
      line2: "lasting value.",
      sub: "ADAM AGENCY guides founders and executives through strategic transitions — from growth to exit.",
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
            "Diagnosis, positioning, and roadmap. We work with executives to clarify vision, align teams, and set priorities that create lasting value.",
          tags: ["Diagnosis", "Vision", "Roadmap"],
        },
        {
          number: "02",
          title: "Operations",
          description:
            "Execution and transformation. Org structure, processes, performance management — we work at the core of operations to accelerate delivery.",
          tags: ["Organisation", "Performance", "Transformation"],
        },
        {
          number: "03",
          title: "SME Transition",
          description:
            "End-to-end support for owner-executives through the sale process: preparation, valuation, structuring, and post-transaction transition.",
          tags: ["Exit", "Valuation", "Transition"],
        },
      ],
    },
    about: {
      label: "The founder",
      line1: "Alexandre",
      line2: "Dufour",
      bio1: "Entrepreneur and exiting founder, Alexandre Dufour built and scaled Côtelé Paris over ten years before completing his exit in 2025. This end-to-end experience — from idea to transaction — is at the heart of ADAM AGENCY's approach.",
      bio2: "He now works with other executives with the same operational rigour, while also investing in high-potential early-stage companies.",
      timeline: [
        { year: "2015", event: "Founded Côtelé Paris" },
        { year: "2018", event: "Retail & e-commerce development" },
        { year: "2022", event: "International expansion" },
        { year: "2025", event: "Exit — founding of ADAM AGENCY" },
      ],
    },
    portfolio: {
      label: "Portfolio",
      headline: "6 early-stage companies.",
      companies: [
        { name: "Company I", sector: "B2B Tech", stage: "Seed", description: "Vertical SaaS for industrial SMEs." },
        { name: "Company II", sector: "Retail", stage: "Series A", description: "DTC brand focused on French craftsmanship." },
        { name: "Company III", sector: "Fintech", stage: "Pre-seed", description: "Financial management tools for exiting founders." },
        { name: "Company IV", sector: "EdTech", stage: "Seed", description: "Accelerated training for business transitions." },
        { name: "Company V", sector: "Marketplace", stage: "Seed", description: "Connecting qualified executives and acquirers." },
        { name: "Company VI", sector: "PropTech", stage: "Pre-seed", description: "Professional asset optimisation for sellers." },
      ],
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

// Widen to string so both fr and en keys are assignable
export type Translations = {
  nav: { services: string; apropos: string; participations: string; contact: string; cta: string };
  hero: { eyebrow: string; line1: string; line2: string; sub: string; cta: string; discover: string };
  services: { label: string; items: { number: string; title: string; description: string; tags: string[] }[] };
  about: { label: string; line1: string; line2: string; bio1: string; bio2: string; timeline: { year: string; event: string }[] };
  portfolio: { label: string; headline: string; companies: { name: string; sector: string; stage: string; description: string }[] };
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
