"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/*
 * Closing section, replacing the footer: two-column FAQ accordion, then the full
 * name as a giant wordmark (photo inside the first letter), then a slim legal/social row.
 * Styled with the site's own language: grid paper, DM Mono eyebrow, Selected Work
 * heading pattern, and the case-study question hover (.faq-* rules in globals.css).
 *
 * TODO(content): the answers below are drafts written from the copy elsewhere on
 * the site. Check each one matches how you actually work before going live.
 */
const FAQS = [
  {
    q: "Strategy, design, or only development?",
    a: "All three. I start with the business problem, decide what is worth building, then design and develop it myself. Nothing gets lost between a strategist, a designer and a developer.",
  },
  {
    q: "How does the process work?",
    a: "Understand the business and the number that matters. Agree on the smallest fix that moves it. Design and build it with weekly check-ins. Launch, measure, and improve from there.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on scope. A focused fix can ship quickly; a full website takes longer. You get a clear timeline together with the plan, before any work starts.",
  },
  {
    q: "Have a website that needs work?",
    a: "Good — that's often the fastest win. I'll review what you have and tell you what is blocking enquiries or sales, and what to fix first, before suggesting anything new.",
  },
  {
    q: "What does ongoing support look like?",
    a: "After launch I stay available for fixes, updates and improvements. We can agree on a simple monthly arrangement, or you can reach out whenever something comes up.",
  },
  {
    q: "How do you handle feedback?",
    a: "You see progress every week, so feedback comes early while changes are still cheap. Revisions are part of the process, not an extra.",
  },
  {
    q: "Do you work under NDA?",
    a: "Yes. I'm happy to sign one before you share any details about your business.",
  },
  {
    q: "Not sure what you need yet?",
    a: "That's normal. Tell me what's slowing your business down, and within 2 working days you'll get a plan for what to fix first.",
  },
];

const SOCIAL = [
  { href: "mailto:mailofggprakash@gmail.com", label: "Email" },
  { href: "https://www.linkedin.com/in/gg-prakash", label: "LinkedIn" },
  { href: "https://github.com/GG-Prakash", label: "GitHub" },
];


function Wordmark() {
  // Full name, closing the page. SVG + textLength makes it span the container exactly.
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 90" className="block w-full h-auto overflow-visible">
      <text
        x="0"
        y="88"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fontFamily="'DM Sans', sans-serif"
        fontWeight="900"
        fontSize="124"
        letterSpacing="-3"
        fill="#F0C020"
      >
        GNANAPRAKASH
      </text>
    </svg>
  );
}

function Item({ item, i, col, open, onToggle }) {
  const btnId = `faq-q-${i}`;
  const panelId = `faq-a-${i}`;
  return (
    <div data-col={col} className={`faq-item rounded-2xl ${open ? "is-open" : ""}`}>
      <h3 className="m-0">
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="faq-btn flex w-full items-center gap-4 px-5 sm:px-7 py-5 sm:py-6 border-0 bg-transparent cursor-pointer text-left text-black rounded-2xl"
          style={{ fontFamily: "inherit" }}
        >
          {/* one line from tablet up; long questions end in "…" rather than wrapping */}
          <span className="flex-1 min-w-0 text-[19px] leading-[31px] lg:text-[24px] lg:leading-[38px] font-bold tracking-[-0.3px] text-black/85 sm:whitespace-nowrap sm:overflow-hidden sm:text-ellipsis">
            {item.q}
          </span>
          <span aria-hidden="true" className="faq-go flex shrink-0 items-center justify-center w-10 h-10 rounded-[10px]">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M4 12h16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              <path className="faq-v" d="M12 4v16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        className="faq-panel grid transition-[grid-template-rows] duration-500"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", transitionTimingFunction: "cubic-bezier(.22,1,.36,1)" }}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="faq-a t-body px-5 sm:pl-7 sm:pr-16 pb-7 -mt-1">
            <p className="m-0">{item.a}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const root = useRef(null);
  const [openIdx, setOpenIdx] = useState(null);

  // One piece at a time, as each reaches the viewport: heading lines rise out of their masks,
  // the intro line fades up, then every card enters on its own, sliding in from its column's
  // side on desktop. Each plays once on the way down and never reverses.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap
        .timeline({ scrollTrigger: { trigger: ".faq-head", start: "top 85%", once: true }, defaults: { ease: "site" } })
        .from(".faq-line", { yPercent: 110, rotate: 2, transformOrigin: "0 100%", duration: 1, stagger: 0.12 })
        .from(".faq-sub", { autoAlpha: 0, y: 40, duration: 0.8 }, "-=0.55");

      const mm = gsap.matchMedia();
      mm.add({ wide: "(min-width: 1024px)" }, ({ conditions }) => {
        gsap.utils.toArray(".faq-item", root.current).forEach((card) => {
          const side = card.dataset.col === "0" ? -1 : 1;
          gsap.from(card, {
            autoAlpha: 0,
            y: 80,
            x: conditions.wide ? side * 60 : 0,
            scale: 0.94,
            duration: 0.9,
            ease: "site",
            scrollTrigger: { trigger: card, start: "top 94%", once: true },
          });
        });
      });

      // The wordmark rises out of its own baseline (the wrapper clips it).
      gsap.from(".faq-mark svg", {
        yPercent: 105,
        duration: 1.2,
        ease: "site",
        scrollTrigger: { trigger: ".faq-mark", start: "top 92%", once: true },
      });
      gsap.from(".faq-legal", {
        autoAlpha: 0,
        y: 24,
        duration: 0.7,
        ease: "site",
        scrollTrigger: { trigger: ".faq-legal", start: "top 98%", once: true },
      });
    },
    { scope: root }
  );

  const toggle = (i) => setOpenIdx((cur) => (cur === i ? null : i));
  // Two independent columns, so opening a card only pushes the cards below it.
  const half = Math.ceil(FAQS.length / 2);
  const columns = [FAQS.slice(0, half), FAQS.slice(half)];

  return (
    <section
      ref={root}
      id="faq"
      className="relative w-full box-border overflow-hidden px-4 sm:px-12 pt-16 lg:pt-[100px] pb-8 bg-white scroll-mt-20"
      style={{ fontFamily: "'DM Sans', sans-serif", color: "#111" }}
    >
      {/* grid paper, continuing straight on from the contact section above */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto">
        <h2 className="faq-head t-h2 m-0">
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <span className="faq-line block">Got any</span>
          </span>
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <span className="faq-line block t-hl">questions?</span>
          </span>
        </h2>
        <p className="faq-sub t-body mt-7 mb-0 max-w-[460px]">
          The things people usually ask before we start working together.
        </p>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
          {columns.map((col, c) => (
            <div key={c} className="flex flex-col gap-4 lg:gap-5">
              {col.map((item, j) => {
                const i = c * half + j;
                return <Item key={item.q} item={item} i={i} col={c} open={openIdx === i} onToggle={() => toggle(i)} />;
              })}
            </div>
          ))}
        </div>

        <div className="faq-mark mt-24 lg:mt-36 overflow-hidden py-[2px]">
          <h2 className="sr-only">Gnanaprakash G</h2>
          <Wordmark />
        </div>

        <div
          className="faq-legal t-small mt-10 pt-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4"
          style={{ borderTop: "1px solid #ECEAE3" }}
        >
          <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} Gnanaprakash G</span>
            <span className="t-label inline-flex items-center gap-2 text-[#6b5300]">
              <span className="w-[7px] h-[7px] rounded-full" style={{ backgroundColor: "#22C55E" }} />
              Taking new projects
            </span>
          </span>
          <span className="flex flex-wrap gap-6">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-[#6e6e6e] hover:text-black no-underline"
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {s.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
