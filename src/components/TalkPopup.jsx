"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL, sendBrief } from "@/lib/talk";
import { Avatar } from "./ContactSection";

/*
 * Contact popup shown on top of an open case study, so the reader can get in
 * touch without losing their place. Same three questions as ContactSection.
 * Closing it (×, the backdrop, Escape via the parent) returns to the story.
 */
export default function TalkPopup({ prefill = "", onClose }) {
  const nameRef = useRef(null);
  const [form, setForm] = useState({ name: "", contact: "", need: prefill });
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);
  const [sentName, setSentName] = useState("");

  useEffect(() => {
    nameRef.current?.focus({ preventScroll: true });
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
  };

  return (
    <>
      <button type="button" aria-label="Close" tabIndex={-1} className="fixed inset-0 z-[2002] block p-0 border-0 cursor-default" style={{ backgroundColor: "rgba(17,17,17,0.35)" }} onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Let's talk"
        className="ct-in fixed left-1/2 top-1/2 z-[2003] box-border w-[min(520px,calc(100vw-32px))] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[22px] bg-white p-6 sm:p-8"
        style={{ translate: "-50% -50%", fontFamily: "'DM Sans', sans-serif", color: "#111", boxShadow: "0 0 0 1px rgba(0,0,0,0.06), 0 40px 100px -30px rgba(0,0,0,0.5)" }}
      >
        <div className="flex items-center gap-3.5">
          <Avatar size={48} />
          <span className="text-[20px] leading-[26px] font-black tracking-[-0.4px] text-black">Let&apos;s talk</span>
          <button
            type="button"
            aria-label="Close"
            className="ml-auto inline-flex items-center justify-center w-10 h-10 rounded-full border-0 cursor-pointer bg-[#F4F2EC] text-[20px] leading-none text-black"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {sentName ? (
          <p role="status" className="ct-q ct-in mt-6 mb-0" style={{ padding: "12px 20px", fontSize: 17, lineHeight: "25px" }}>
            <strong className="font-extrabold">Got it, {sentName}.</strong> You&apos;ll get a plan for what to fix first within 2 working days.
          </p>
        ) : (
          <form onSubmit={send} noValidate className="flex flex-col gap-[18px] mt-6">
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
                aria-describedby="tp-err"
                style={{ borderColor: err ? "#E0907F" : "#E6E4DC" }}
              />
              <span id="tp-err" role="alert" className="text-[13px] font-medium" style={{ color: "#B4321E" }}>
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
                or email{" "}
                <a href={`mailto:${EMAIL}`} className="text-black font-bold no-underline break-all" style={{ borderBottom: "2px solid #F5C200" }}>
                  {EMAIL}
                </a>
              </span>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
