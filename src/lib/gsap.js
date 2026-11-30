"use client";

/*
 * Single place to set up GSAP. Import gsap, ScrollTrigger, Flip and useGSAP
 * from here (not from "gsap" directly) so plugins are always registered.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip, CustomEase, useGSAP);
  // The site's signature curve, cubic-bezier(.22, 1, .36, 1), also used in globals.css.
  CustomEase.create("site", "0.22,1,0.36,1");
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/*
 * Fade + rise elements as they scroll into view. Elements that enter together
 * are staggered. Call inside useGSAP so everything is cleaned up on unmount.
 */
export function revealOnScroll(targets, { y = 30, duration = 0.6, stagger = 0.08, start = "top bottom-=60" } = {}) {
  const els = gsap.utils.toArray(targets);
  if (!els.length || prefersReducedMotion()) return;

  gsap.set(els, { autoAlpha: 0, y });
  ScrollTrigger.batch(els, {
    start,
    once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration, stagger, ease: "site", overwrite: true }),
  });
}

export { gsap, ScrollTrigger, Flip, useGSAP };
