"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { EMAIL, TALK_EVENT, openTalk, sendBrief } from "@/lib/talk";

/*
 * Contact from the "v3 copy 6 · L sidebar · Let's talk" board.
 * When the section scrolls into view it plays a short chat intro (avatar,
 * typing dots, "Have something in mind?", the Let's Talk button). The button,
 * or any openTalk() call elsewhere on the page, turns it into a three-question
 * form that sends through EmailJS.
 */

// Intro stages: 2 avatar + typing · 3 question · 4 typing again · 5 button
// Each "message" (the question, then the button) is preceded by its own typing dots.
const STEPS = [
  [2, 0],
  [3, 1200],
  [4, 1650],
  [5, 2850],
];
const DONE = 5;

// Contact headline, one entry per line; the last line is the yellow one.
const HEAD_LINES = ["Let's Find", "What's Holding", "Your Business", "Back."];

/*
 * Optical left edge for big type. Every letter carries its own empty space on the left
 * (L and B a lot, W and Y almost none), so at 136px the lines start at visibly different
 * points. Measure the first letter of each line in the loaded font and pull its mask left
 * by exactly that space, so every line's ink starts on the column edge, like the paragraph.
 * The shift is stored in em, so it follows the clamp()ed font size without re-measuring.
 */
function alignInkLeft(masks) {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return;
  masks.forEach((mask) => {
    const line = mask.firstElementChild;
    const cs = getComputedStyle(line);
    const size = parseFloat(cs.fontSize);
    ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    // actualBoundingBoxLeft: distance the ink reaches left of the pen; negative = ink starts to the right.
    const inkLeft = ctx.measureText(line.textContent.charAt(0)).actualBoundingBoxLeft;
    mask.style.marginLeft = `${(inkLeft / size).toFixed(4)}em`;
  });
}

// The hero cutout (black & white, transparent PNG) on a solid brand-yellow circle
// for contrast. No outer ring. Framed wide: the photo is the full circle width,
// showing head, shoulders and hand, with the face centred horizontally.
const avatar = {
  position: "relative",
  flexShrink: 0,
  display: "block",
  overflow: "hidden",
  borderRadius: 9999,
  backgroundColor: "#F5C200",
};

export function Avatar({ size = 60, className = "" }) {
  return (
    <span className={className} style={{ ...avatar, width: size, height: size }}>
      <img
        src="/Herobannerimage.png"
        alt="Gnanaprakash G"
        style={{ position: "absolute", left: "2%", top: "4%", width: "100%", height: "auto", maxWidth: "none" }}
      />
    </span>
  );
}

function EmailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className="text-black font-bold no-underline break-all" style={{ borderBottom: "2px solid #F5C200" }}>
      {EMAIL}
    </a>
  );
}

// Each word rolls up and is replaced by its copy, one after another.
function RollText({ text }) {
  const words = text.split(" ");
  return (
    <span className="ct-lbl" aria-hidden="true" style={{ gap: "0.28em" }}>
      {words.map((w, i) => (
        <span key={i} className={`ct-w${i === words.length - 1 ? " ct-last" : ""}`} style={{ "--d": `${i * 0.06}s` }}>
          <span>
            <span>{w}</span>
            <span>{w}</span>
          </span>
        </span>
      ))}
    </span>
  );
}

export default function ContactSection() {
  const root = useRef(null);
  const nameRef = useRef(null);
  const chatRef = useRef(null);
  const timers = useRef([]);
  const started = useRef(false);

  const [ct, setCt] = useState(0);
  const [talk, setTalk] = useState(null); // null | "form" | "sent"
  const [roll, setRoll] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", need: "" });
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);
  const [sentName, setSentName] = useState("");

  // Headline lines rise out of their masks one after another, then the sentence below fades up.
  // Plays once on the way down; it never reverses.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline({ scrollTrigger: { trigger: ".ct-head", start: "top 85%", once: true }, defaults: { ease: "site" } })
        .from(".ct-line", { yPercent: 110, rotate: 2, transformOrigin: "0 100%", duration: 1, stagger: 0.12 })
        .from(".ct-sub", { autoAlpha: 0, y: 40, duration: 0.8 }, "-=0.55");
    },
    { scope: root }
  );

  // Line the headline's ink up on one left edge, once the heading font has loaded.
  useEffect(() => {
    const masks = [...root.current.querySelectorAll(".ct-mask")];
    if (!masks.length) return;
    let live = true;
    const cs = getComputedStyle(masks[0].firstElementChild);
    const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const run = () => live && alignInkLeft(masks);
    (document.fonts?.load(font, HEAD_LINES.join("")) ?? Promise.resolve()).then(run, run);
    return () => {
      live = false;
    };
  }, []);

  // Play the chat intro once, when the avatar row itself has scrolled into view
  // (not the whole section: the big headline would otherwise start it off-screen).
  useEffect(() => {
    const el = chatRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (started.current || !entries.some((e) => e.isIntersecting)) return;
        started.current = true;
        io.disconnect();
        if (prefersReducedMotion()) return setCt(DONE);
        STEPS.forEach(([n, ms]) => timers.current.push(setTimeout(() => setCt((c) => Math.max(c, n)), ms)));
      },
      // (nearly) all of the row is above the bottom 15% of the screen, so it starts where you're looking
      { threshold: 0.9, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    const pending = timers.current;
    return () => {
      io.disconnect();
      pending.forEach(clearTimeout);
    };
  }, []);

  // The form is taller than the intro; re-measure so triggers further down (FAQ) stay accurate.
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, [talk]);

  // Open the form from anywhere on the page.
  useEffect(() => {
    const onOpen = (e) => {
      started.current = true;
      timers.current.forEach(clearTimeout);
      setCt(DONE);
      setTalk("form");
      setErr("");
      setForm((f) => ({ ...f, need: e.detail?.prefill || f.need }));
      setTimeout(() => {
        root.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 450);
      }, 30);
    };
    window.addEventListener(TALK_EVENT, onOpen);
    return () => window.removeEventListener(TALK_EVENT, onOpen);
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const send = async (e) => {
    e.preventDefault();
    setErr("");
    setSending(true);
    const problem = await sendBrief(form);
    setSending(false);
    if (problem) return setErr(problem);
    setSentName(form.name.trim().split(" ")[0] || "thanks");
    setTalk("sent");
    setForm({ name: "", contact: "", need: "" });
  };

  const on = (n) => (ct >= n ? "on" : "");

  return (
    <section ref={root} id="contact" className="relative w-full box-border px-4 sm:px-12 pt-8 pb-16 lg:pt-[60px] lg:pb-[100px] bg-white scroll-mt-20" style={{ fontFamily: "'DM Sans', sans-serif", color: "#111" }}>
      {/* grid paper, the same as Intro, Selected Work and FAQ. Anchored to the bottom
          edge so it runs on seamlessly into the FAQ grid below (no double line). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          backgroundPosition: "left bottom",
        }}
      />
      {/* one left-aligned column, headline, chat underneath */}
      {/* same column as the FAQ below (1280px, px-4 / sm:px-12), so both headings share one left edge */}
      <div className="relative max-w-[1280px] mx-auto flex flex-col items-start">
        {/* Each line rises out of its own mask; the padding/negative margin keeps descenders unclipped.
            .ct-mask gets its left shift from alignInkLeft (on the mask, so the mask doesn't clip it). */}
        <h2 className="ct-head t-display m-0">
          {HEAD_LINES.map((text, i) => (
            <span key={text} className="ct-mask block overflow-hidden pb-[0.12em] -mb-[0.12em]">
              <span className={`ct-line block${i === HEAD_LINES.length - 1 ? " t-hl" : ""}`}>{text}</span>
            </span>
          ))}
        </h2>
        <p className="ct-sub t-body mt-8 lg:mt-10 mb-0 max-w-[640px]">
          Every business has one change that matters most. Tell me where things feel stuck, and you&apos;ll get a clear view of
          what&apos;s working, what&apos;s in the way and what to fix first. Then I plan it, build it and see it through to launch.
        </p>

        <div ref={chatRef} className="flex gap-4 sm:gap-5 items-start mt-12 lg:mt-14 w-full max-w-[560px]">
          <Avatar className={`ct-av ${ct >= 2 ? "on" : ""}`} />
          <div className="flex flex-col items-start gap-3.5 flex-1 min-w-0">
            {ct === 2 && (
              <span className="ct-dots ct-bub" role="status" aria-label="typing">
                <i />
                <i />
                <i />
              </span>
            )}
            {/* body-text sizes, via .ct-q-body (globals.css) */}
            {ct >= 3 && (
              <span className="ct-q ct-q-body ct-bub">
                Have something in mind?
              </span>
            )}

            {!talk && (
              <>
                {ct === 4 && (
                  <span className="ct-dots ct-bub" role="status" aria-label="typing">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
                <div className={`ct-pbtn ${on(5)}`} hidden={ct === 4}>
                  <button
                    type="button"
                    className={`ct-btn inline-flex items-center justify-center h-14 lg:h-16 px-8 lg:px-10 border-0 rounded-[12px] cursor-pointer text-[19px] lg:text-[22px] ${roll ? "ct-roll" : ""}`}
                    style={{ fontFamily: "inherit", fontWeight: 700, color: "rgba(0,0,0,0.85)", backgroundColor: "#F0C020", boxShadow: "0 10px 30px -10px rgba(240,192,32,0.6)" }}
                    aria-label="Let's Talk"
                    onClick={() => openTalk()}
                    onMouseEnter={() => setRoll(true)}
                    onAnimationEnd={(e) => e.animationName === "ctRoll" && e.target.closest(".ct-last") && setRoll(false)}
                  >
                    <RollText text="Let's Talk" />
                  </button>
                </div>
              </>
            )}

            {talk === "form" && (
              <form onSubmit={send} noValidate className="flex flex-col gap-[18px] w-full max-w-[460px]">
                <label className="ct-in flex flex-col gap-2.5">
                  <span className="ct-q">What&apos;s your name?</span>
                  <input ref={nameRef} className="tk-i" type="text" name="from_name" autoComplete="name" placeholder="Your name" value={form.name} onChange={set("name")} />
                </label>
                <label className="ct-in2 flex flex-col gap-2.5">
                  <span className="ct-q">Best email or phone to reply on?</span>
                  <input
                    className="tk-i"
                    type="text"
                    name="from_email"
                    autoComplete="email"
                    placeholder="you@business.com or +91 …"
                    value={form.contact}
                    onChange={set("contact")}
                    aria-invalid={err ? "true" : undefined}
                    aria-describedby="tk-err"
                    style={{ borderColor: err ? "#E0907F" : "#E6E4DC" }}
                  />
                  <span id="tk-err" role="alert" className="text-[13px] font-medium" style={{ color: "#B4321E" }}>
                    {err}
                  </span>
                </label>
                <label className="ct-in3 flex flex-col gap-2.5">
                  <span className="ct-q">What do you need help with?</span>
                  <textarea
                    className="tk-i"
                    name="message"
                    rows={3}
                    placeholder="e.g. people leave my store without buying"
                    value={form.need}
                    onChange={set("need")}
                    style={{ height: 100, paddingTop: 13, resize: "none", lineHeight: "22px" }}
                  />
                </label>
                <div className="flex items-center gap-[18px] flex-wrap">
                  <button
                    type="submit"
                    disabled={sending}
                    className="ct-btn inline-flex items-center justify-center h-14 px-8 border-0 rounded-[12px] cursor-pointer text-black"
                    style={{ font: "inherit", fontSize: 16, fontWeight: 800, backgroundColor: "#F0C020" }}
                  >
                    {sending ? "Sending…" : "Send"}
                  </button>
                  <span className="t-small">
                    or email <EmailLink />
                  </span>
                </div>
              </form>
            )}

            {talk === "sent" && (
              <span role="status" className="ct-q ct-in" style={{ padding: "12px 20px", fontSize: 17, lineHeight: "25px", maxWidth: 420 }}>
                <strong className="font-extrabold">Got it, {sentName}.</strong> You&apos;ll get a plan for what to fix first within 2 working days.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
