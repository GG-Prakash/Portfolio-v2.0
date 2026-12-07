"use client";

import SiteHero from "./SiteHero";
import Intro from "./Intro";
import SelectedWork from "./SelectedWork";
import ContactSection from "./ContactSection";
import Faq from "./Faq";

/*
 * Page layout follows the "v3 copy 6 final" design board.
 * Faq is the closing section and stands in for the footer.
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="w-full">
        <SiteHero />
        <Intro />
        <SelectedWork />
        <ContactSection />
        <Faq />
      </main>
    </div>
  );
}
