"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/*
 * Hero from the "v3 copy 3" design board.
 * Desktop (lg+): the 1526x1008 artboard is drawn on a fixed stage and scaled
 * with CSS `zoom` to fit the viewport. The nav lives outside the stage so it
 * can turn into a fixed pill once it scrolls up to the top.
 * Mobile (<lg): the same content, stacked.
 */

const STAGE_W = 1526;
const STAGE_H = 1008;
const EASE = [0.22, 1, 0.36, 1];

const LEFT_LINKS = [
  { href: "#top", label: "Home", active: true },
  { href: "#work", label: "Work" },
  { href: "#results", label: "Results" },
];
const RIGHT_LINKS = [
  { href: "#clients", label: "Clients" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const SKILLS = [
  { label: "Product Thinking", icon: <path d="M12 2a10 10 0 1 0 10 10H12z" fill="#F0C020" /> },
  {
    label: "Research & Discovery",
    icon: (
      <>
        <circle cx="7" cy="7" r="5" fill="#F0C020" />
        <circle cx="17" cy="7" r="5" fill="#F0C020" />
        <circle cx="7" cy="17" r="5" fill="#F0C020" />
        <circle cx="17" cy="17" r="5" fill="#F0C020" />
      </>
    ),
  },
  { label: "Strategic Planning", icon: <path d="M2 20V8l5 5 5-9 5 9 5-5v12z" fill="#F0C020" /> },
  { label: "Metrics & Experimentation", icon: <path d="M12 1l11 11-11 11L1 12z" fill="#F0C020" /> },
  { label: "Data-Driven Decision Making", icon: <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" fill="#F0C020" /> },
];

const glass = {
  backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.2) 100%)",
  backdropFilter: "blur(40px) saturate(180%)",
  WebkitBackdropFilter: "blur(40px) saturate(180%)",
  border: "1px solid rgba(255,255,255,0.85)",
  boxShadow: "0 10px 40px -10px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.9)",
  borderRadius: 14,
};

const bigWord = {
  fontFamily: "'Noto Serif', serif",
  fontStretch: "75%",
  fontWeight: 800,
  whiteSpace: "nowrap",
  textAlign: "center",
  margin: 0,
};

const navLink = (active) => ({
  fontSize: 15,
  fontWeight: 700,
  color: "#000",
  textDecoration: "none",
  padding: "8px 0",
  borderBottom: active ? "2px solid #F0C020" : "2px solid transparent",
});

const navBase = {
  display: "flex",
  alignItems: "center",
  gap: 36,
  fontFamily: "'DM Sans', sans-serif",
  letterSpacing: 2,
  lineHeight: "20px",
  textTransform: "uppercase",
};

function NavLinks({ links }) {
  return links.map((l) => (
    <a key={l.href} href={l.href} style={navLink(l.active)}>
      {l.label}
    </a>
  ));
}

function ArrowIcon({ size = 14 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

function Ctas({ className = "", style }) {
  return (
    <div className={`flex flex-wrap justify-center gap-[14px] ${className}`} style={style}>
      <a
        href="#contact"
        className="inline-flex items-center gap-3 h-14 pl-[26px] pr-2 rounded-full no-underline"
        style={{
          backgroundColor: "#F0C020",
          color: "#000",
          boxShadow: "0 10px 30px -10px rgba(240,192,32,0.6)",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        <span>Let&apos;s Talk Business</span>
        <span className="flex items-center justify-center w-10 h-10 rounded-full" style={{ backgroundColor: "#000", color: "#F0C020" }}>
          <ArrowIcon />
        </span>
      </a>
      <a
        href="#work"
        className="inline-flex items-center h-14 px-7 rounded-full no-underline"
        style={{ ...glass, borderRadius: 9999, color: "#000", fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 600 }}
      >
        See Results
      </a>
    </div>
  );
}

function SkillsCard({ style, className = "" }) {
  return (
    <div
      className={className}
      style={{
        ...glass,
        boxSizing: "border-box",
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 17,
        fontWeight: 700,
        lineHeight: "22px",
        color: "#000",
        ...style,
      }}
    >
      {SKILLS.map((s) => (
        <span key={s.label} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
            {s.icon}
          </svg>
          {s.label}
        </span>
      ))}
    </div>
  );
}

function ProjectsCard({ style, className = "" }) {
  return (
    <div
      className={className}
      style={{ ...glass, boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", gap: 18, fontFamily: "'DM Sans', sans-serif", ...style }}
    >
      <svg aria-hidden="true" width="60" height="52" viewBox="0 0 64 56">
        <path d="M4 8h18l10 30L42 8h18L44 48H22z" fill="#F0C020" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", color: "#000", fontSize: 20, fontWeight: 700, lineHeight: "25px" }}>
        <span style={{ fontSize: 26, fontWeight: 900, letterSpacing: -0.8 }}>20+</span>
        <span>Projects shipped</span>
      </div>
    </div>
  );
}

function IndustriesCard({ style, className = "" }) {
  return (
    <div
      className={className}
      style={{
        ...glass,
        boxSizing: "border-box",
        padding: "24px 18px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        fontFamily: "'DM Sans', sans-serif",
        textAlign: "center",
        ...style,
      }}
    >
      <span style={{ fontSize: 76, fontWeight: 900, letterSpacing: -3, lineHeight: "70px", color: "#F0C020" }}>5+</span>
      <span style={{ fontSize: 20, fontWeight: 700, lineHeight: "24px", color: "#000" }}>
        Industries
        <br />
        served
      </span>
    </div>
  );
}

const rise = (delay, y = 120) => ({
  initial: { y, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 1.2, delay, ease: EASE },
});

export default function SiteHero() {
  const [zoom, setZoom] = useState(1);
  const [stuck, setStuck] = useState(false);
  const [barW, setBarW] = useState(740);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  // Fit the artboard to the viewport width.
  useEffect(() => {
    const fit = () => setZoom(Math.min(1, window.innerWidth / STAGE_W));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Pin the nav into a pill once it reaches the top of the viewport.
  useEffect(() => {
    const onScroll = () => {
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const next = isDesktop && window.scrollY >= 318 * Math.min(1, window.innerWidth / STAGE_W);
      setStuck((prev) => {
        if (next && !prev) {
          const l = leftRef.current ? leftRef.current.offsetWidth : 300;
          const r = rightRef.current ? rightRef.current.offsetWidth : 300;
          setBarW(l + r + 36 + 72);
        }
        return next;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const navTransition = "left .55s cubic-bezier(.22,1,.36,1), right .55s cubic-bezier(.22,1,.36,1), translate .55s cubic-bezier(.22,1,.36,1)";

  return (
    <section id="top" className="relative w-full overflow-hidden bg-white" style={{ fontFamily: "Outfit, sans-serif" }}>
      {/* ───────────── Desktop: scaled artboard ───────────── */}
      <div className="hidden lg:block">
        {/* sticky pill behind the nav */}
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            left: "50%",
            top: 10,
            width: barW,
            height: 52,
            borderRadius: 9999,
            backgroundColor: "rgba(255,255,255,0.94)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "0 0 0 1px #ECEAE3, 0 14px 30px -18px rgba(0,0,0,0.35)",
            opacity: stuck ? 1 : 0,
            translate: stuck ? "-50% 0px" : "-50% -72px",
            transition: "opacity .4s ease, translate .45s cubic-bezier(.22,1,.36,1)",
            pointerEvents: "none",
            zIndex: 999,
          }}
        />
        <nav
          ref={leftRef}
          aria-label="Main"
          style={{
            ...navBase,
            position: stuck ? "fixed" : "absolute",
            zIndex: stuck ? 1000 : 40,
            left: stuck ? "50%" : `calc(50% - ${665 * zoom}px)`,
            top: stuck ? 18 : 336 * zoom,
            translate: stuck ? "calc(-100% - 18px) 0" : "0 0",
            transition: navTransition,
          }}
        >
          <NavLinks links={LEFT_LINKS} />
        </nav>
        <nav
          ref={rightRef}
          aria-label="Secondary"
          style={{
            ...navBase,
            position: stuck ? "fixed" : "absolute",
            zIndex: stuck ? 1000 : 40,
            right: stuck ? "50%" : `calc(50% - ${669 * zoom}px)`,
            top: stuck ? 18 : 334 * zoom,
            translate: stuck ? "calc(100% + 18px) 0" : "0 0",
            transition: navTransition,
          }}
        >
          <NavLinks links={RIGHT_LINKS} />
        </nav>

        <div style={{ width: STAGE_W, height: STAGE_H, margin: "0 auto", position: "relative", zoom }}>
          <div className="flex justify-center" style={{ position: "absolute", inset: 0 }}>
            {/* back word */}
            <motion.h1
              aria-hidden="true"
              {...rise(0.6, 300)}
              transition={{ duration: 1.4, delay: 0.6, ease: EASE }}
              style={{ ...bigWord, position: "absolute", left: 0, right: 0, top: 2, fontSize: 280, lineHeight: "420px", color: "#F0C020", zIndex: 0 }}
            >
              ABOUT ME
            </motion.h1>

            {/* banner */}
            <motion.img
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              src="/Herobannerimage.png"
              alt="Gnanaprakash G"
              style={{ position: "relative", zIndex: 10, display: "block", width: 740, maxWidth: 740, height: 1109, objectFit: "cover", marginTop: -110, alignSelf: "flex-start" }}
            />

            {/* hollow front word */}
            <motion.p
              aria-hidden="true"
              initial={{ y: 300, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.9, ease: EASE }}
              style={{
                ...bigWord,
                position: "absolute",
                left: 0,
                right: 0,
                top: 2,
                fontSize: 280,
                lineHeight: "420px",
                color: "transparent",
                WebkitTextStroke: "2px #fff",
                zIndex: 20,
              }}
            >
              ABOUT ME
            </motion.p>
          </div>

          {/* glass cards */}
          <motion.div {...rise(1.2)} style={{ position: "absolute", left: "calc(50% - 483px)", top: 520, zIndex: 40 }}>
            <ProjectsCard style={{ width: 270, height: 128 }} />
          </motion.div>
          <motion.div {...rise(1.35)} style={{ position: "absolute", left: "calc(50% - 403px)", top: 675, zIndex: 40 }}>
            <IndustriesCard style={{ width: 190, height: 200 }} />
          </motion.div>
          <motion.div {...rise(1.3)} style={{ position: "absolute", left: "calc(50% + 232px)", top: 482, zIndex: 45 }}>
            <SkillsCard style={{ width: 290 }} />
          </motion.div>

          {/* headline */}
          <motion.h2
            {...rise(1.1)}
            style={{
              position: "absolute",
              left: "calc(50% - 180px)",
              top: 482,
              width: 391,
              margin: 0,
              zIndex: 44,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: -3,
              lineHeight: "86px",
              color: "#000",
              textShadow: "0 2px 18px rgba(255,255,255,0.55)",
            }}
          >
            Products,
            <br />
            Built for
            <br />
            Business.
          </motion.h2>

          <motion.div {...rise(1.5)} style={{ position: "absolute", left: 0, right: 0, top: 795, zIndex: 45 }}>
            <Ctas />
          </motion.div>

          <motion.p
            {...rise(1.4)}
            style={{ position: "absolute", left: 54, top: 793, margin: 0, zIndex: 45, fontFamily: "'DM Sans', sans-serif", fontSize: 22, letterSpacing: -0.3, lineHeight: "36px", color: "#000" }}
          >
            Websites that grow revenue.
            <br />
            That&apos;s a Product.
          </motion.p>
          <motion.p
            {...rise(1.4)}
            style={{ position: "absolute", right: 25, top: 740, width: 430, margin: 0, zIndex: 45, fontFamily: "'DM Sans', sans-serif", fontSize: 23, letterSpacing: -0.3, lineHeight: "37px", color: "#000" }}
          >
            I find what&apos;s blocking growth, plan the smallest fix that moves the number, and ship it fast.
          </motion.p>

          <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 100, zIndex: 30, pointerEvents: "none", backgroundImage: "linear-gradient(to top, #fff 0%, rgba(255,255,255,0) 100%)" }} />
        </div>
      </div>

      {/* ───────────── Mobile / tablet: stacked ───────────── */}
      <div className="lg:hidden px-4 pt-5 pb-14">
        <nav aria-label="Main" className="flex flex-wrap justify-center gap-x-6 gap-y-1" style={{ ...navBase, gap: undefined, letterSpacing: 1.5 }}>
          <NavLinks links={[...LEFT_LINKS, ...RIGHT_LINKS]} />
        </nav>

        <div className="relative mt-6 flex justify-center">
          <motion.h1
            aria-hidden="true"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
            style={{ ...bigWord, position: "absolute", left: 0, right: 0, top: 0, fontSize: "18.5vw", lineHeight: 1.3, color: "#F0C020" }}
          >
            ABOUT ME
          </motion.h1>
          <img src="/Herobannerimage.png" alt="Gnanaprakash G" className="relative z-10 block w-full max-w-[520px] object-cover" />
          <p
            aria-hidden="true"
            style={{ ...bigWord, position: "absolute", left: 0, right: 0, top: 0, zIndex: 20, fontSize: "18.5vw", lineHeight: 1.3, color: "transparent", WebkitTextStroke: "1.5px #fff" }}
          >
            ABOUT ME
          </p>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-30 h-24 pointer-events-none bg-gradient-to-t from-white to-transparent" />
        </div>

        <div className="relative z-40 -mt-10 text-center">
          <h2 className="m-0 text-[52px] sm:text-[64px] leading-[1.02] font-black tracking-[-2px] text-black" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Products, Built for Business.
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] text-[19px] leading-[30px] text-black" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            I find what&apos;s blocking growth, plan the smallest fix that moves the number, and ship it fast.
          </p>
          <Ctas className="mt-7" />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[620px] mx-auto">
          <ProjectsCard style={{ height: 128, background: "#fff", border: "1px solid #ECEAE3" }} />
          <IndustriesCard style={{ minHeight: 128, flexDirection: "row", background: "#fff", border: "1px solid #ECEAE3" }} />
          <SkillsCard className="sm:col-span-2" style={{ background: "#fff", border: "1px solid #ECEAE3" }} />
        </div>
      </div>
    </section>
  );
}
