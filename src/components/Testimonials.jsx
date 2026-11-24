"use client";

/*
 * Client quotes. Not rendered yet: the design board only has placeholder
 * quotes. Fill in real ones below, then add <Testimonials /> in Home.jsx.
 */
const QUOTES = [
  { quote: "Add a short quote from Zentan about the launch and the leads that came in.", name: "Client name", role: "Role, Zentan Global" },
  { quote: "Add a short quote from Ramraj Cotton about the search fix and what changed.", name: "Client name", role: "Role, Ramraj Cotton" },
];

export default function Testimonials() {
  return (
    <section aria-label="Testimonials" className="w-full box-border px-4 sm:px-12 py-20 lg:py-[104px] bg-black text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-[1280px] mx-auto">
        <p className="mt-0 mb-[18px] text-[13px] tracking-[4px] uppercase" style={{ fontFamily: "'DM Mono', monospace", color: "#F0C020" }}>
          Client words
        </p>
        <h2 className="mt-0 mb-12 text-[40px] leading-[46px] lg:text-[56px] lg:leading-[60px] font-black tracking-[-2px]">
          What it&apos;s like to <span style={{ color: "#F0C020" }}>work together.</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {QUOTES.map((q) => (
            <figure key={q.role} className="m-0 p-9 rounded-3xl" style={{ border: "1.5px dashed rgba(240,192,32,0.55)", backgroundColor: "rgba(255,255,255,0.04)" }}>
              <div aria-hidden="true" style={{ fontFamily: "'Noto Serif', serif", fontSize: 72, lineHeight: "40px", color: "#F0C020" }}>
                “
              </div>
              <blockquote className="mt-3.5 mb-7 mx-0 text-[22px] leading-[34px] italic" style={{ color: "rgba(255,255,255,0.75)" }}>
                {q.quote}
              </blockquote>
              <figcaption className="text-[15px]">
                <strong className="text-white">{q.name}</strong>
                <span style={{ color: "rgba(255,255,255,0.6)" }}> · {q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
