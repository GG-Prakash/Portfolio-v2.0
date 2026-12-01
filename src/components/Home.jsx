"use client";

import { useEffect, useState } from "react";
import Preloader from "./Preloader";
import SiteHero from "./SiteHero";
import Intro from "./Intro";
import SelectedWork from "./SelectedWork";
import Clients from "./Clients";
import ContactSection from "./ContactSection";
import SiteFooter from "./SiteFooter";

const PRELOADER_MS = 2000;

/*
 * Page layout follows the "v3 copy 6 final" design board.
 *
 * The Lottie preloader shows for the first 2s. The page mounts after it so the
 * hero's GSAP entrance animation plays on screen rather than behind it.
 */
export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), PRELOADER_MS);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <Preloader />;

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
