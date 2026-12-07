"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { openTalk } from "@/lib/talk";

/*
 * Hero from the "v3 copy 3" design board.
 * Desktop (lg+): the 1526x1008 artboard is drawn on a fixed stage and scaled
 * with CSS `zoom` to fit the viewport. The nav lives outside the stage so it
 * can turn into a fixed pill once it scrolls up to the top.
 * Mobile (<lg): the same content, stacked.
 */

const STAGE_W = 1526;
const STAGE_H = 1008;


// In page order: Hero → Intro (#about) → Selected Work → Contact → FAQ.
const LEFT_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
];
const RIGHT_LINKS = [
  { href: "#contact", label: "Contact" },
  { href: "#faq", label: "FAQ" },
];
const SECTION_IDS = [...LEFT_LINKS, ...RIGHT_LINKS].map((l) => l.href.slice(1));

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
  transition: "border-color .3s ease",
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

function NavLinks({ links, active }) {
  return links.map((l) => {
    const on = l.href === `#${active}`;
    return (
      <a key={l.href} href={l.href} aria-current={on ? "location" : undefined} style={navLink(on)}>
        {l.label}
      </a>
    );
  });
}

// True once the page has scrolled more than `y` px (checked once per frame).
function useScrolledPast(y) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setPast(window.scrollY > y);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [y]);
  return past;
}

// Scroll-spy: the section whose top has passed 40% of the viewport height is "current".
function useActiveSection() {
  const [active, setActive] = useState(SECTION_IDS[0]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom the last section may never reach the line, so pick it.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = SECTION_IDS[SECTION_IDS.length - 1];
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll(); // first check on the next frame (e.g. after a reload partway down)
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}


function Ctas({ className = "", style }) {
  return (
    <div className={`flex flex-wrap justify-center gap-[14px] ${className}`} style={style}>
      <Button
        asChild
        className="h-14 px-7 rounded-full no-underline text-[16px] font-bold font-heading hover:bg-primary hover:brightness-105"
        style={{ boxShadow: "0 10px 30px -10px rgba(240,192,32,0.6)" }}
      >
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            openTalk();
          }}
        >
          <span>Let&apos;s Talk Business</span>
        </a>
      </Button>
      <Button
        asChild
        variant="ghost"
        className="h-14 px-7 rounded-full no-underline text-black text-[16px] font-semibold font-heading hover:bg-white/50 hover:text-black"
        style={{ ...glass, borderRadius: 9999 }}
      >
        <a href="#work">See Results</a>
      </Button>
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


export default function SiteHero() {
  const [zoom, setZoom] = useState(1);
  const [stuck, setStuck] = useState(false);
  const [barW, setBarW] = useState(740);
  // The two nav groups differ in width (3 items vs 2), so the sticky pill is
  // shifted by half the difference to keep equal padding on both ends.
  const [barShift, setBarShift] = useState(0);
  const active = useActiveSection();
  // Phones/tablets: the inline menu at the top of the hero is ~60px tall; once
  // it has scrolled away, a sticky pill with the same links slides in.
  const mStuck = useScrolledPast(80);
  const rootRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  // Fit the artboard to the viewport width.
  useEffect(() => {
    const fit = () => setZoom(Math.min(1, window.innerWidth / STAGE_W));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useGSAP(
    () => {
      // Entrance: every [data-rise] element rises in at its own offset on one timeline.
      if (!prefersReducedMotion()) {
        const tl = gsap.timeline({ defaults: { ease: "site" } });
        gsap.utils.toArray("[data-rise]").forEach((el) => {
          tl.from(
            el,
            { y: Number(el.dataset.y ?? 120), opacity: 0, duration: Number(el.dataset.dur ?? 1.2) },
            Number(el.dataset.rise)
          );
        });

        /*
         * Nav entrance. Each half flies in from its own top corner of the screen and
         * settles into place, so the two halves converge and frame the hero.
         *
         * Timing, against the rest of the hero timeline (seconds):
         *   0.00  photo fades in
         *   0.15  nav halves leave the corners (both together, mirrored)
         *   0.60  ABOUT ME starts rising
         *   1.10  headline starts; the nav is already ~95% of the way there
         *   1.25  nav lands, before the cards and CTAs land (2.4 to 2.7),
         *         so the navigation is usable early and doesn't compete with them
         * 1.1s on the site ease (fast start, long soft landing) suits a ~600px trip:
         * any faster feels like a jump, any slower and the menu lags behind the content.
         * The fade only covers the first 0.35s, so the move does the work, not a crossfade.
         */
        const NAV_AT = 0.15;
        const NAV_DUR = 1.1;
        const corner = (side) => ({
          x: (_, el) => {
            const r = el.getBoundingClientRect();
            return side === "left" ? -(r.right + 24) : window.innerWidth - r.left + 24;
          },
          y: (_, el) => -(el.getBoundingClientRect().bottom + 24),
          duration: NAV_DUR,
          clearProps: "transform",
        });
        tl.from("[data-nav='left']", corner("left"), NAV_AT);
        tl.from("[data-nav='right']", corner("right"), NAV_AT);
        tl.from("[data-nav]", { opacity: 0, duration: 0.35, ease: "power1.out", clearProps: "opacity" }, NAV_AT);

        // Mobile/tablet: the six links sit on one centred row, so a full corner trip
        // would cross the screen. The same idea, shortened: the left three slide in
        // from the left and the right three from the right, outermost links first.
        tl.from(
          "[data-mnav] a",
          {
            x: (i) => (i < LEFT_LINKS.length ? -48 : 48),
            opacity: 0,
            duration: 0.8,
            stagger: { each: 0.06, from: "edges" },
            clearProps: "transform,opacity",
          },
          NAV_AT
        );
      }

      // Desktop only: pin the nav into a pill once it reaches the top of the viewport.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const stick = (on) => {
          if (on) {
            const l = leftRef.current ? leftRef.current.offsetWidth : 300;
            const r = rightRef.current ? rightRef.current.offsetWidth : 300;
            setBarW(l + r + 36 + 72);
            setBarShift((r - l) / 2);
          }
          setStuck(on);
        };
        ScrollTrigger.create({
          start: () => 338 * Math.min(1, window.innerWidth / STAGE_W),
          end: "max",
          invalidateOnRefresh: true,
          onEnter: () => stick(true),
          onLeaveBack: () => stick(false),
        });
        return () => setStuck(false);
      });
    },
    { scope: rootRef }
  );

  const navTransition = "left .55s cubic-bezier(.22,1,.36,1), right .55s cubic-bezier(.22,1,.36,1), translate .55s cubic-bezier(.22,1,.36,1)";

  return (
    <section ref={rootRef} id="top" className="relative w-full overflow-hidden bg-white" style={{ fontFamily: "Outfit, sans-serif" }}>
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
            translate: stuck ? `calc(-50% + ${barShift}px) 0px` : `calc(-50% + ${barShift}px) -72px`,
            transition: "opacity .4s ease, translate .45s cubic-bezier(.22,1,.36,1)",
            pointerEvents: "none",
            zIndex: 999,
          }}
        />
        <nav
          ref={leftRef}
          className={`nav-div ${stuck ? "is-stuck" : ""}`}
          aria-label="Main"
          style={{
            ...navBase,
            position: stuck ? "fixed" : "absolute",
            zIndex: stuck ? 1000 : 40,
            left: stuck ? "50%" : `calc(50% - ${665 * zoom}px)`,
            top: stuck ? 18 : 356 * zoom,
            translate: stuck ? "calc(-100% - 18px) 0" : "0 0",
            transition: navTransition,
          }}
        >
          {/* GSAP flies this inner wrapper in, not the <nav>: tweening the nav itself
              would merge and then wipe its CSS `translate`, which positions the sticky halves. */}
          <div data-nav="left" style={{ display: "flex", alignItems: "center", gap: 36 }}>
            <NavLinks links={LEFT_LINKS} active={active} />
          </div>
        </nav>
        <nav
          ref={rightRef}
          className={`nav-div ${stuck ? "is-stuck" : ""}`}
          aria-label="Secondary"
          style={{
            ...navBase,
            position: stuck ? "fixed" : "absolute",
            zIndex: stuck ? 1000 : 40,
            right: stuck ? "50%" : `calc(50% - ${665 * zoom}px)`,
            top: stuck ? 18 : 356 * zoom,
            translate: stuck ? "calc(100% + 18px) 0" : "0 0",
            transition: navTransition,
          }}
        >
          <div data-nav="right" style={{ display: "flex", alignItems: "center", gap: 36 }}>
            <NavLinks links={RIGHT_LINKS} active={active} />
          </div>
        </nav>

        <div style={{ width: STAGE_W, height: STAGE_H, margin: "0 auto", position: "relative", zoom }}>
          <div className="flex justify-center" style={{ position: "absolute", inset: 0 }}>
            {/* back word */}
            <h1
              aria-hidden="true"
              data-rise="0.6"
              data-y="300"
              data-dur="1.4"
              style={{ ...bigWord, position: "absolute", left: 0, right: 0, top: 30, fontSize: 280, lineHeight: "420px", color: "#F0C020", zIndex: 0 }}
            >
              ABOUT ME
            </h1>

            {/* banner */}
            <img
              data-rise="0"
              data-y="0"
              data-dur="1"
              src="/Herobannerimage.png"
              alt="Gnanaprakash G"
              style={{
                position: "relative",
                zIndex: 10,
                display: "block",
                width: 740,
                maxWidth: 740,
                height: 1109,
                objectFit: "cover",
                marginTop: -110,
                alignSelf: "flex-start",
              }}
            />

            {/* hollow front word: masked by the photo's own silhouette so the white
                outline only shows over the photo, never on the yellow letters */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 20,
                pointerEvents: "none",
                WebkitMaskImage: "url(/Herobannerimage.png)",
                maskImage: "url(/Herobannerimage.png)",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskSize: "740px 1109px",
                maskSize: "740px 1109px",
                WebkitMaskPosition: `${(STAGE_W - 740) / 2}px -110px`,
                maskPosition: `${(STAGE_W - 740) / 2}px -110px`,
              }}
            >
              <p
                data-rise="0.9"
                data-y="300"
                data-dur="1.4"
                style={{
                  ...bigWord,
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 30,
                  fontSize: 280,
                  lineHeight: "420px",
                  color: "transparent",
                  WebkitTextStroke: "2px #fff",
                }}
              >
                ABOUT ME
              </p>
            </div>
          </div>

          {/* glass cards */}
          <div data-rise="1.2" style={{ position: "absolute", left: "calc(50% - 483px)", top: 520, zIndex: 40 }}>
            <ProjectsCard style={{ width: 270, height: 128 }} />
          </div>
          <div data-rise="1.35" style={{ position: "absolute", left: "calc(50% - 403px)", top: 675, zIndex: 40 }}>
            <IndustriesCard style={{ width: 190, height: 200 }} />
          </div>
          <div data-rise="1.3" style={{ position: "absolute", left: "calc(50% + 232px)", top: 482, zIndex: 45 }}>
            <SkillsCard style={{ width: 290 }} />
          </div>

          {/* headline */}
          <h2
            data-rise="1.1"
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
          </h2>

          <div data-rise="1.5" style={{ position: "absolute", left: 0, right: 0, top: 795, zIndex: 45 }}>
            <Ctas />
          </div>

          <p
            data-rise="1.4"
            style={{ position: "absolute", left: 54, top: 793, margin: 0, zIndex: 45, fontFamily: "'DM Sans', sans-serif", fontSize: 22, letterSpacing: -0.3, lineHeight: "36px", color: "#000" }}
          >
            Websites that grow revenue.
            <br />
            That&apos;s a Product.
          </p>
          <p
            data-rise="1.4"
            style={{ position: "absolute", right: 25, top: 740, width: 430, margin: 0, zIndex: 45, fontFamily: "'DM Sans', sans-serif", fontSize: 23, letterSpacing: -0.3, lineHeight: "37px", color: "#000" }}
          >
            I find what&apos;s blocking growth, plan the smallest fix that moves the number, and ship it fast.
          </p>

          <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 100, zIndex: 30, pointerEvents: "none", backgroundImage: "linear-gradient(to top, #fff 0%, rgba(255,255,255,0) 100%)" }} />
        </div>
      </div>

      {/* ───────────── Mobile / tablet: sticky pill once the hero menu scrolls away ───────────── */}
      <div
        className="lg:hidden fixed left-1/2 top-2.5 z-[1000] max-w-[calc(100vw-16px)] overflow-x-auto rounded-full px-4 min-[380px]:px-5 sm:px-7"
        aria-hidden={!mStuck}
        inert={!mStuck}
        style={{
          backgroundColor: "rgba(255,255,255,0.94)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          boxShadow: "0 0 0 1px #ECEAE3, 0 14px 30px -18px rgba(0,0,0,0.35)",
          opacity: mStuck ? 1 : 0,
          translate: mStuck ? "-50% 0px" : "-50% -72px",
          transition: "opacity .4s ease, translate .45s cubic-bezier(.22,1,.36,1)",
        }}
      >
        <nav aria-label="Main (sticky)" className="mnav flex flex-nowrap items-center h-12" style={{ ...navBase, gap: undefined, letterSpacing: 1.2 }}>
          <NavLinks links={[...LEFT_LINKS, ...RIGHT_LINKS]} active={active} />
        </nav>
      </div>

      {/* ───────────── Mobile / tablet: stacked ───────────── */}
      <div className="lg:hidden px-4 pt-5 pb-14">
        {/* one row on phones: smaller type and tighter gaps so all five links fit at 360px+ */}
        <nav data-mnav aria-label="Main" className="mnav nav-div flex flex-nowrap justify-center" style={{ ...navBase, gap: undefined, letterSpacing: 1.2 }}>
          <NavLinks links={[...LEFT_LINKS, ...RIGHT_LINKS]} active={active} />
        </nav>

        <div className="relative mt-6 flex justify-center">
          <h1
            aria-hidden="true"
            data-rise="0.3"
            data-y="80"
            style={{ ...bigWord, position: "absolute", left: 0, right: 0, top: 0, fontSize: "18.5vw", lineHeight: 1.3, color: "#F0C020" }}
          >
            ABOUT ME
          </h1>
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
