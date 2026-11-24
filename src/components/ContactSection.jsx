"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const LINKS = {
  whatsapp: "https://wa.me/919384707189",
  email: "mailofggprakash@gmail.com",
  linkedin: "https://www.linkedin.com/in/gg-prakash",
  github: "https://github.com/GG-Prakash",
};

const mono = { fontFamily: "'DM Mono', monospace" };
const inputCls =
  "box-border w-full px-4 border border-[#E6E4DC] rounded-xl bg-white text-[15px] text-[#111] outline-none focus:border-black focus:ring-2 focus:ring-[#F0C020]/50";

export default function ContactSection() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(formRef.current);
    const name = String(data.get("from_name") || "").trim();
    const email = String(data.get("from_email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus({ type: "error", msg: "Please fill in your name, email and goal." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", msg: "Please enter a valid email." });
      return;
    }

    setSending(true);
    setStatus({ type: "", msg: "" });
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY }
      );
      formRef.current.reset();
      setStatus({ type: "ok", msg: `Thanks ${name}, your brief is on its way. I'll reply within a day.` });
    } catch {
      setStatus({ type: "error", msg: "Couldn't send right now. Please try WhatsApp or email instead." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="w-full box-border px-4 sm:px-12 py-20 lg:py-28 bg-white scroll-mt-20" style={{ fontFamily: "'DM Sans', sans-serif", color: "#111" }}>
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="flex flex-col gap-6 pt-2">
          <p className="m-0 uppercase tracking-[4px] text-[13px]" style={{ ...mono, color: "#8A6A00" }}>
            Contact
          </p>
          <h2 className="m-0 text-[44px] leading-[48px] lg:text-[64px] lg:leading-[66px] font-black tracking-[-2.4px] text-black">
            Let&apos;s move <span style={{ color: "#F0C020" }}>your numbers.</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[18px] leading-[29px] text-[#555]">
            Tell me the goal and the deadline. Within a day, you&apos;ll get a plan for what to build first.
          </p>
          <div className="flex flex-col gap-3 mt-2">
            <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-between box-border h-[68px] px-[22px] rounded-2xl no-underline text-black" style={{ backgroundColor: "#F0C020" }}>
              <span className="flex flex-col">
                <span className="text-[11px] tracking-[2px] uppercase" style={{ ...mono, color: "rgba(0,0,0,0.65)" }}>
                  WhatsApp · fastest reply
                </span>
                <span className="text-[17px] font-bold">+91 93847 07189</span>
              </span>
              <span aria-hidden="true" className="text-[20px]">↗</span>
            </a>
            <a href={`mailto:${LINKS.email}`} className="flex items-center justify-between box-border h-[68px] px-[22px] rounded-2xl no-underline text-[#111]" style={{ border: "1.5px solid #E6E4DC" }}>
              <span className="flex flex-col min-w-0">
                <span className="text-[11px] tracking-[2px] uppercase text-[#6e6e6e]" style={mono}>
                  Email
                </span>
                <span className="text-[15px] sm:text-[17px] font-semibold truncate">{LINKS.email}</span>
              </span>
              <span aria-hidden="true" className="text-[20px]">↗</span>
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-between box-border h-14 px-[22px] rounded-2xl no-underline text-[#111] text-[16px] font-semibold" style={{ border: "1.5px solid #E6E4DC" }}>
                LinkedIn<span aria-hidden="true">↗</span>
              </a>
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="flex items-center justify-between box-border h-14 px-[22px] rounded-2xl no-underline text-[#111] text-[16px] font-semibold" style={{ border: "1.5px solid #E6E4DC" }}>
                GitHub<span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="mt-1.5 mb-0 flex items-center gap-2 text-[14px] text-[#6e6e6e]">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#22C55E" }} />
              Usually replies within a day · Chennai, IST
            </p>
          </div>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="box-border flex flex-col gap-[18px] p-6 sm:p-9 rounded-3xl" style={{ backgroundColor: "#F6F5F1" }}>
          <input type="hidden" name="subject" value="New project brief" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#111]">
              Name
              <input name="from_name" type="text" placeholder="John Doe" autoComplete="name" className={`${inputCls} h-[52px]`} />
            </label>
            <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#111]">
              Email
              <input name="from_email" type="email" placeholder="john@example.com" autoComplete="email" className={`${inputCls} h-[52px]`} />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#111]">
            Goal &amp; deadline
            <textarea name="message" rows={6} placeholder="We need more enquiries before our March launch..." className={`${inputCls} h-[180px] py-3.5 resize-none`} />
          </label>
          {status.msg && (
            <p role="status" className={`m-0 text-[14px] font-semibold ${status.type === "ok" ? "text-[#15803D]" : "text-[#B91C1C]"}`}>
              {status.msg}
            </p>
          )}
          <button
            type="submit"
            disabled={sending}
            className="flex items-center justify-center gap-2.5 h-14 border-0 rounded-full bg-black text-white text-[16px] font-semibold cursor-pointer disabled:opacity-60 disabled:cursor-wait"
          >
            {sending ? "Sending…" : "Send brief"}
            <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-full text-black text-[14px]" style={{ backgroundColor: "#F0C020" }}>
              ↗
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
