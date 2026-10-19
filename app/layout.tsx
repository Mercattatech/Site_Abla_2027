import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ContatoFlutuante } from "@/components/layout/ContatoFlutuante";
import { BarraAviso } from "@/components/layout/BarraAviso";
import { Gtm } from "@/components/analytics/Gtm";
import { RastreadorCliques } from "@/components/analytics/RastreadorCliques";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-montserrat", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-open-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ABLA – Associação Brasileira das Locadoras de Automóveis",
    template: "%s | ABLA",
  },
  description: site.descricao,
  applicationName: "ABLA",
  formatDetection: { telephone: false },
  openGraph: { locale: "pt_BR", siteName: "ABLA – Associação Brasileira das Locadoras de Automóveis", type: "website" },
};

// Zoom liberado (WCAG 1.4.4): sem maximum-scale nem user-scalable=no.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#003566",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${openSans.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#conteudo" className="sr-only-focavel fixed left-4 top-4 z-[70] rounded-md bg-sol-500 px-4 py-3 font-bold text-azul-900 shadow-elevado">
          Pular para o conteúdo
        </a>
        <BarraAviso />
        <Header />
        <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <ContatoFlutuante />
        <CookieBanner />
        <Gtm gtmId={site.gtmId} />
        <RastreadorCliques />
      </body>
    </html>
  );
}
