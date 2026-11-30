"use client";

import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { prefersReducedMotion } from "@/lib/gsap";
import { TALK_EVENT, openTalk } from "@/lib/talk";

/*
 * Contact from the "v3 copy 6 · L sidebar · Let's talk" board.
 * When the section scrolls into view it plays a short chat intro (avatar,
 * typing dots, "Have something in mind?", the Let's Talk button). The button,
 * or any openTalk() call elsewhere on the page, turns it into a three-question
 * form that sends through EmailJS.
 */

const EMAIL = "mailofggprakash@gmail.com";

// Intro stages: 1 avatar · 2 typing · 3 question · 4 typing · 5 button · 6 reply note
const STEPS = [
  [2, 0],
  [3, 1200],
  [4, 1650],
  [5, 2850],
  [6, 3150],
];
const DONE = 6;

const avatar = {
  flexShrink: 0,
  borderRadius: 9999,
  objectFit: "cover",
  objectPosition: "50% 6%",
  backgroundColor: "#F6EBCB",
  boxShadow: "0 0 0 3px #ffffff, 0 0 0 4px #ECEAE3",
};

export function Avatar({ size = 56, className = "" }) {
  return <img src="/Herobannerimage.png" alt="Gnanaprakash G" className={className} style={{ ...avatar, width: size, height: size }} />;
}

function EmailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className="text-black font-bold no-underline break-all" style={{ borderBottom: "2px solid #F5C200" }}>
      {EMAIL}
    </a>
  );
}

// Each letter rolls up and is replaced by its copy, one after another.
function RollText({ text }) {
  const chars = [...text];
  return (
    <span className="ct-lbl" aria-hidden="true">
      {chars.map((c, i) =>
        c === " " ? (
          <span key={i} style={{ width: "0.28em" }} />
        ) : (
          <span key={i} className={`ct-w${i === chars.length - 1 ? " ct-last" : ""}`} style={{ "--d": `${i * 0.03}s` }}>
            <span>
              <span>{c}</span>
              <span>{c}</span>
            </span>
          </span>
        )
      )}
    </span>
  );
}

export default function ContactSection() {
  const root = useRef(null);
  const nameRef = useRef(null);
  const timers = useRef([]);
  const started = useRef(false);

  const [ct, setCt] = useState(0);
  const [talk, setTalk] = useState(null); // null | "form" | "sent"
  const [roll, setRoll] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", need: "" });
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);
  const [sentName, setSentName] = useState("");

  // Play the chat intro once, when the section comes into view.
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (started.current || !entries.some((e) => e.isIntersecting)) return;
        started.current = true;
        io.disconnect();
        if (prefersReducedMotion()) return setCt(DONE);
        STEPS.forEach(([n, ms]) => timers.current.push(setTimeout(() => setCt((c) => Math.max(c, n)), ms)));
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    const pending = timers.current;
    return () => {
      io.disconnect();
      pending.forEach(clearTimeout);
    };
  }, []);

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
    const name = form.name.trim();
    const contact = form.contact.trim();
    const need = form.need.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact);
    const isPhone = /^\+?[\d\s-]{8,}$/.test(contact);
    if (!isEmail && !isPhone) {
      setErr("Add an email or phone number so I can reply.");
      return;
    }

    setErr("");
    setSending(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          subject: "New project brief",
          from_name: name || "(no name)",
          from_email: contact,
          reply_to: isEmail ? contact : "",
          message: need || "(left blank)",
        },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY }
      );
      setSentName(name.split(" ")[0] || "thanks");
      setTalk("sent");
      setForm({ name: "", contact: "", need: "" });
    } catch {
      setErr(`Couldn't send right now. Please email me at ${EMAIL} instead.`);
    } finally {
      setSending(false);
    }
  };

  const on = (n) => (ct >= n ? "on" : "");

  return (
    <section ref={root} id="contact" className="w-full box-border px-6 sm:px-12 pt-[88px] pb-24 lg:py-28 bg-white scroll-mt-20" style={{ fontFamily: "'DM Sans', sans-serif", color: "#111" }}>
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 min-[901px]:grid-cols-2 gap-10 min-[901px]:gap-16 items-start">
        <div className="flex flex-col gap-6 pt-2">
          <p className="m-0 uppercase tracking-[4px] text-[13px]" style={{ fontFamily: "'DM Mono', monospace", color: "#8A6A00" }}>
            Contact
          </p>
          <h2 className="m-0 text-[44px] leading-[48px] lg:text-[64px] lg:leading-[66px] font-black tracking-[-2.4px] text-black">
            Let&apos;s move <span style={{ color: "#F0C020" }}>your numbers.</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[18px] leading-[29px] text-[#555]">
            Tell me what&apos;s slowing your business down. Within a day, you&apos;ll get a plan for what to fix first.
          </p>
        </div>

        <div className="flex gap-4 items-start min-[901px]:pt-[52px]">
          <Avatar className={`ct-av ${ct >= 1 ? "on" : ""}`} />
          <div className="flex flex-col items-start gap-3.5 flex-1 min-w-0">
            {ct === 2 && (
              <span className="ct-dots ct-bub" role="status" aria-label="typing">
                <i />
                <i />
                <i />
              </span>
            )}
            {ct >= 3 && (
              <span className="ct-q ct-bub" style={{ padding: "12px 20px", fontSize: 18, lineHeight: "24px" }}>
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
                    className={`ct-btn ct-tbtn inline-flex items-center justify-center h-14 px-8 border-0 cursor-pointer text-black ${roll ? "ct-roll" : ""}`}
                    style={{ font: "inherit", fontSize: 18, fontWeight: 800, backgroundColor: "#F0C020", boxShadow: "0 10px 30px -10px rgba(240,192,32,0.6)" }}
                    aria-label="Let's Talk"
                    onClick={() => openTalk()}
                    onMouseEnter={() => setRoll(true)}
                    onAnimationEnd={(e) => e.animationName === "ctRoll" && e.target.closest(".ct-last") && setRoll(false)}
                  >
                    <RollText text="Let's Talk" />
                  </button>
                </div>
                <p className={`ct-st ${on(6)}m-0 flex flex-wrap items-center gap-2 text-[14px] text-[#6e6e6e]`}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#22C55E" }} />
                  Usually replies within a day · or email <EmailLink />
                </p>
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
                    className="ct-btn inline-flex items-center justify-center h-[52px] px-[34px] border-0 rounded-full cursor-pointer text-black"
                    style={{ font: "inherit", fontSize: 16, fontWeight: 800, backgroundColor: "#F0C020" }}
                  >
                    {sending ? "Sending…" : "Send"}
                  </button>
                  <span className="text-[14px] text-[#6e6e6e]">
                    or email <EmailLink />
                  </span>
                </div>
              </form>
            )}

            {talk === "sent" && (
              <span role="status" className="ct-q ct-in" style={{ padding: "12px 20px", fontSize: 17, lineHeight: "25px", maxWidth: 420 }}>
                <strong className="font-extrabold">Got it, {sentName}.</strong> You&apos;ll get a plan for what to fix first within a day.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
