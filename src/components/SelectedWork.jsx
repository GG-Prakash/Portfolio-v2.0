"use client";

import { useRef, useState } from "react";
import { useGSAP, revealOnScroll } from "@/lib/gsap";
import CaseWindow from "./CaseWindow";
import { WORK } from "./work-data";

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

/*
 * Selected Work from the "v3 copy 6 final" board: one folder per industry.
 * Opening a folder pours a case-study window out of it (see CaseWindow).
 * A folder with a single project opens straight onto that case study.
 */
export default function SelectedWork() {
  const grid = useRef(null);
  const folders = useRef([]);
  const [open, setOpen] = useState(null); // { cat, art } | null

  useGSAP(() => revealOnScroll(grid.current.children), { scope: grid });

  const openCat = (i) => setOpen({ cat: i, art: WORK[i].items.length === 1 ? 0 : null });
  const openItem = (cat, art) => setOpen({ cat, art });
  const getOrigin = (i) => folders.current[i]?.querySelector("svg")?.getBoundingClientRect() ?? null;
  const onClosed = () => {
    const i = open?.cat;
    setOpen(null);
    if (i != null) folders.current[i]?.focus({ preventScroll: true });
  };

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
        <h2 className="m-0 text-[54px] leading-[54px] lg:text-[80px] lg:leading-[78px] font-black tracking-[-2px] lg:tracking-[-3.4px] text-black">
          Selected
          <br />
          <span style={{ color: "#F5C200" }}>Work.</span>
        </h2>
        <p className="mt-7 mb-0 max-w-[460px] text-[18px] leading-[29px] text-[#555]">
          Client work, grouped by industry. Open a folder to read the decision behind each project.
        </p>

        <div ref={grid} className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-5 gap-7 lg:gap-5 mt-16">
          {WORK.map((w, i) => (
            <div key={w.title}>
              <button
                type="button"
                ref={(el) => (folders.current[i] = el)}
                className={`fx block w-full p-0 border-0 bg-transparent cursor-pointer text-left text-black ${open?.cat === i ? "fx-open" : ""}`}
                aria-label={`Open the ${w.title} folder`}
                aria-haspopup="dialog"
                onClick={() => openCat(i)}
              >
                <div
                  className="fx-icon"
                  style={{ padding: "6px 4% 0", filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.06)) drop-shadow(0 14px 22px rgba(0,0,0,0.12))" }}
                >
                  <Folder id={`wf${i}`} name={w.title} />
                </div>
              </button>
              <div className="flex justify-center items-center gap-3 mt-4 text-center">
                <span className="text-[12px] tracking-[1px] text-[#6e6e6e]" style={{ fontFamily: "'DM Mono', monospace" }}>
                  {w.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {open && <CaseWindow cat={open.cat} art={open.art} getOrigin={getOrigin} onOpenItem={openItem} onClosed={onClosed} />}
    </section>
  );
}
