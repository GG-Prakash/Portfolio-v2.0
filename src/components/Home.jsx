"use client";

import SiteHero from "./SiteHero";
import Intro from "./Intro";
import SelectedWork from "./SelectedWork";
import Clients from "./Clients";
import ContactSection from "./ContactSection";
import SiteFooter from "./SiteFooter";

/*
 * Page layout follows the "v3 copy 6 final" design board.
 *
 * The Lottie preloader (./Preloader.jsx) is kept but not shown. To bring it
 * back, render <Preloader /> for the first 2s before the page, as before.
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="w-full">
        <SiteHero />
        <Intro />
        <SelectedWork />
        <Clients />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
