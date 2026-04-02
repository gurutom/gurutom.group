"use client";

import { I18nProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Offers from "@/components/Offers";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <I18nProvider>
      <Header />
      <main>
        <Hero />
        <Offers />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </I18nProvider>
  );
}
