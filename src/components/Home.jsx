"use client";

import { useState, useEffect } from "react";
import Preloader from "./Preloader";
import SiteHero from "./SiteHero";
import Intro from "./Intro";
import SelectedWork from "./SelectedWork";
import Work from "./work";
import Projects from "./projects";
import Clients from "./Clients";
import ContactSection from "./ContactSection";
import SiteFooter from "./SiteFooter";

/*
 * Page layout follows the "v3 copy 3" design board.
 * `Work` (How I Work / process) and `Projects` are the original sections,
 * kept unchanged and placed after Selected Work.
 */
export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timeout);
  }, []);

  if (loading) return <Preloader />;

  return (
    <div className="min-h-screen bg-white">
      <main className="w-full">
        <SiteHero />
        <Intro />
        <SelectedWork />
        <div id="process">
          <Work />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <Clients />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
