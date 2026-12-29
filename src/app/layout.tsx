import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/unbounded";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { GlassBackground } from "@/components/GlassBackground";
import { Header } from "@/components/Header";

const DESCRIPTION =
  "Ремонт холодильников, стиральных машин, плит, кондиционеров и другой техники на дому в Москве и области. Выезд мастера за 47 минут, диагностика бесплатно при ремонте, гарантия до 12 месяцев.";

export const metadata: Metadata = {
  title: {
    default: "РемТех — ремонт бытовой техники на дому в Москве и МО",
    template: "%s — РемТех",
  },
  description: DESCRIPTION,
  keywords: [
    "ремонт бытовой техники",
    "ремонт холодильников",
    "ремонт стиральных машин",
    "вызов мастера на дом",
    "сервисный центр",
  ],
  openGraph: {
    title: "РемТех — ремонт бытовой техники на дому",
    description: DESCRIPTION,
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="font-sans text-ink antialiased">
        <GlassBackground />
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
