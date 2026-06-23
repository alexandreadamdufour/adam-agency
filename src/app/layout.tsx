import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LangProvider } from "@/context/lang";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ADAM AGENCY — Stratégie & Transitions d'entreprise",
  description:
    "ADAM AGENCY accompagne les dirigeants-cédants dans la stratégie, les opérations et la transmission de leur PME. Fondée par Alexandre Dufour, ex-CEO Côtelé Paris.",
  metadataBase: new URL("https://adamagency.fr"),
  openGraph: {
    title: "ADAM AGENCY",
    description: "Stratégie · Opérations · Transmission PME",
    url: "https://adamagency.fr",
    siteName: "ADAM AGENCY",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full bg-[#0a0a0a] text-[#f0ede8]">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
