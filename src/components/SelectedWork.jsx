"use client";

import { motion } from "framer-motion";

/* Case-study links: replace "#" with the real URL for each one. */
const WORK = [
  { name: "Zentan Global", sector: "Education consultancy", href: "#" },
  { name: "Ramraj Cotton", sector: "E-commerce", href: "#" },
  { name: "PLUS 91 Cinemas", sector: "Film studio", href: "#" },
  { name: "Culture of India", sector: "Commerce platform", href: "#" },
];

function Sheet({ x, y, accent }) {
  // One paper inside the folder, drawn at offset (x, y) from the base sheet.
  const t = (px, py) => `${px + x} ${py + y}`;
  return (
    <>
      <path
        d={`M${t(42, 30)} H${168 + x} L${t(186, 48)} V${136 + y} Q${t(186, 142)} ${t(180, 142)} H${42 + x} Q${t(36, 142)} ${t(36, 136)} V${36 + y} Q${t(36, 30)} ${t(42, 30)} Z`}
        fill="#FFFFFF"
        stroke="#E6E1D6"
        strokeWidth="1"
      />
      <path d={`M${t(168, 30)} V${42 + y} Q${t(168, 48)} ${t(174, 48)} H${186 + x} Z`} fill="#F1EDE4" stroke="#E6E1D6" strokeWidth="1" strokeLinejoin="round" />
      {accent ? (
        <>
          <rect x={50 + x} y={44 + y} width="52" height="6" rx="3" fill="#F5C200" />
          <rect x={50 + x} y={58 + y} width="122" height="30" rx="4" fill="#FBF3D6" />
          <rect x={50 + x} y={96 + y} width="108" height="4" rx="2" fill="#ECE8DF" />
          <rect x={50 + x} y={106 + y} width="84" height="4" rx="2" fill="#ECE8DF" />
          <rect x={50 + x} y={116 + y} width="96" height="4" rx="2" fill="#ECE8DF" />
        </>
      ) : (
        <>
          <rect x={50 + x} y={44 + y} width="52" height="6" rx="3" fill="#D8D3C7" />
          <rect x={50 + x} y={60 + y} width="112" height="4" rx="2" fill="#ECE8DF" />
          <rect x={50 + x} y={70 + y} width="92" height="4" rx="2" fill="#ECE8DF" />
          <rect x={50 + x} y={80 + y} width="104" height="4" rx="2" fill="#ECE8DF" />
          <rect x={50 + x} y={90 + y} width="78" height="4" rx="2" fill="#ECE8DF" />
        </>
      )}
    </>
  );
}

function Folder({ id, name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 256 200" style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6EBCB" />
          <stop offset="1" stopColor="#EFE0B6" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F5F3EE" />
        </linearGradient>
      </defs>
      <path className="fx-back" d="M12 24 Q12 10 26 10 H90 Q99 10 104 17 L110 25 H230 Q244 25 244 39 V176 Q244 190 230 190 H26 Q12 190 12 176 Z" fill={`url(#${id}b)`} />
      <g className="fx-paper">
        <g className="fx-d1">
          <Sheet x={0} y={0} />
        </g>
        <g className="fx-d3">
          <Sheet x={34} y={-2} />
        </g>
        <g className="fx-d2">
          <Sheet x={17} y={-8} accent />
        </g>
      </g>
      <g className="fx-front">
        <rect x="12" y="50" width="232" height="140" rx="13" fill={`url(#${id}f)`} stroke="#E4E0D6" strokeWidth="1" />
        <path d="M25 51 H231" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <text x="30" y="172" fontFamily="DM Sans, sans-serif" fontSize="19" fontWeight="800" letterSpacing="-0.4" fill="#000000">
          {name}
        </text>
        <g className="fx-arrow">
          <rect x="204" y="150" width="28" height="28" rx="8" fill="#F5C200" />
          <path d="M213 169 L223 159 M215 159 H223 V167" stroke="#000000" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="w-full box-border px-4 sm:px-12 pt-16 pb-24 lg:pb-[120px] bg-white scroll-mt-20"
      style={{
        backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
        fontFamily: "'DM Sans', sans-serif",
        color: "#111",
      }}
    >
      <span id="results" />
      <div className="max-w-[1280px] mx-auto">
        <div className="flex justify-between items-start gap-10">
          <h2 className="m-0 text-[54px] leading-[54px] lg:text-[80px] lg:leading-[78px] font-black tracking-[-2px] lg:tracking-[-3.4px] text-black">
            Selected
            <br />
            <span style={{ color: "#F5C200" }}>Work.</span>
          </h2>
          <a
            href="https://github.com/GG-Prakash"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-3 px-3.5 py-2 rounded-full text-black no-underline text-[14px] font-bold shrink-0"
            style={{ border: "1.5px solid #000" }}
          >
            GitHub ↗
          </a>
        </div>
        <p className="mt-7 mb-0 max-w-[460px] text-[18px] leading-[29px] text-[#555]">
          Client work and independent projects. Open a folder to see the decision behind each one.
        </p>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-7 mt-16">
          {WORK.map((w, i) => (
            <motion.div
              key={w.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <a href={w.href} className="fx block no-underline text-black" aria-label={`${w.name} case study`}>
                <div
                  className="fx-icon"
                  style={{ padding: "6px 4% 0", filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.06)) drop-shadow(0 14px 22px rgba(0,0,0,0.12))" }}
                >
                  <Folder id={`wf${i}`} name={w.name} />
                </div>
              </a>
              <div className="flex justify-between items-center gap-3 mt-4">
                <span className="text-[12px] tracking-[1px] text-[#6e6e6e]" style={{ fontFamily: "'DM Mono', monospace" }}>
                  {w.sector}
                </span>
                <a href={w.href} className="shrink-0 text-[14px] font-extrabold text-black no-underline pb-px" style={{ borderBottom: "2px solid #F5C200" }}>
                  Case study ↗
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
