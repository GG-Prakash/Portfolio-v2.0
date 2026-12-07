"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { prefersReducedMotion } from "@/lib/gsap";
import TalkPopup from "./TalkPopup";
import { Avatar } from "./ContactSection";
import { WORK } from "./work-data";

/*
 * Case-study window from the "v3 copy 6 final" board.
 * Opens out of the clicked folder with a "genie" warp, closes back into it.
 * Left: projects in the folder. Right: either a guide ("start from your
 * problem") or one case study.
 */

const mono = { fontFamily: "'DM Mono', monospace" };
const RULE = "#ECEAE3";

/* ───────────── genie warp ───────────── */

// Perspective matrix that maps a w×h rectangle onto the quad q (TL, TR, BR, BL).
function quad(w, h, q) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let a13 = 0, a23 = 0;
  const den = dx1 * dy2 - dx2 * dy1;
  if (Math.abs(den) > 1e-9) {
    a13 = (dx3 * dy2 - dx2 * dy3) / den;
    a23 = (dx1 * dy3 - dx3 * dy1) / den;
  }
  const a11 = x1 - x0 + a13 * x1, a21 = x3 - x0 + a23 * x3, a31 = x0;
  const a12 = y1 - y0 + a13 * y1, a22 = y3 - y0 + a23 * y3, a32 = y0;
  return `matrix3d(${[a11 / w, a12 / w, 0, a13 / w, a21 / h, a22 / h, 0, a23 / h, 0, 0, 1, 0, a31, a32, 0, 1].join(",")})`;
}

/*
 * Slices a snapshot of the window into horizontal strips and moves each strip
 * between the folder rect `o` and the window rect, so the window pours out of
 * (or back into) the folder. The real window stays hidden until it finishes.
 */
const GENIE_OPEN_MS = 560;
const GENIE_CLOSE_MS = 470;
const GENIE_EASE = 2.2;

/*
 * `from` (optional) is the progress 0..1 to start at, so a close that
 * interrupts an open continues from where the window is instead of jumping.
 * The returned cancel function reports the progress it stopped at.
 */
function genie(win, o, opening, done, from) {
  const finish = () => done && done();
  if (!win || !o || prefersReducedMotion() || !window.requestAnimationFrame) {
    win && (win.style.visibility = "");
    finish();
    return () => (opening ? 1 : 0);
  }

  const W = win.getBoundingClientRect();
  const N = Math.max(24, Math.min(36, Math.round(W.height / 24)));
  const sh = W.height / N;
  const paneTop = win.querySelector(".cw-pane")?.scrollTop || 0;

  // No CSS filter here: a full-viewport drop-shadow re-rasterises every frame
  // and is what made the motion stutter.
  const outer = document.createElement("div");
  outer.setAttribute("aria-hidden", "true");
  outer.inert = true;
  outer.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2002;pointer-events:none;";
  const layer = document.createElement("div");
  layer.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;contain:layout paint;";
  outer.appendChild(layer);

  // Keep the window's classes so the snapshot has the same flex layout,
  // white background, rounded corners and scrollable pane as the real one.
  const base = win.cloneNode(true);
  ["role", "aria-modal", "aria-label", "id", "tabindex"].forEach((a) => base.removeAttribute(a));
  Object.assign(base.style, {
    position: "absolute",
    left: "0px",
    right: "auto",
    bottom: "auto",
    translate: "none",
    transform: "none",
    visibility: "visible",
    boxShadow: "none",
    width: W.width + "px",
    height: W.height + "px",
  });

  const strips = [];
  for (let i = 0; i < N; i++) {
    const strip = document.createElement("div");
    strip.style.cssText = `position:absolute;left:0;top:0;width:${W.width}px;height:${sh + 1}px;overflow:hidden;transform-origin:0 0;will-change:transform;backface-visibility:hidden;contain:strict;`;
    const c = i === 0 ? base : base.cloneNode(true);
    c.style.top = -i * sh + "px";
    strip.appendChild(c);
    layer.appendChild(strip);
    strips.push({ el: strip, clone: c });
  }
  const fx = o.left + o.width / 2, wx = W.left + W.width / 2;
  const topLeads = o.top + o.height / 2 >= W.top + W.height / 2;
  const S = 1.05;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const smooth = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const at = (v, t) => {
    const d = topLeads ? v : 1 - v;
    const r = smooth(clamp(t * (1 + S) - d * S));
    const y = o.top + v * o.height + (W.top + v * W.height - (o.top + v * o.height)) * r;
    const w = o.width + (W.width - o.width) * r;
    const x = fx + (wx - fx) * r;
    return { y, l: x - w / 2, r: x + w / 2 };
  };
  const dur = opening ? GENIE_OPEN_MS : GENIE_CLOSE_MS;
  const tOf = (p) => (opening ? 1 - Math.pow(1 - p, GENIE_EASE) : 1 - Math.pow(p, GENIE_EASE));
  const f = from == null ? (opening ? 0 : 1) : clamp(from);
  const p0 = opening ? 1 - Math.pow(1 - f, 1 / GENIE_EASE) : Math.pow(1 - f, 1 / GENIE_EASE);

  // Strip edges k = 0..N. Rows travel at staggered speeds (that is the genie
  // curve); when the folder sits near the middle of the screen a faster row
  // could overtake its neighbour, folding the strips into a flat "block".
  // The pass below keeps rows in order with a minimum gap, so the window
  // squeezes through the neck instead of folding over itself.
  const ys = new Float64Array(N + 1), ls = new Float64Array(N + 1), rs = new Float64Array(N + 1);
  const gap = (Math.min(o.height, W.height) / N) * 0.35;
  let tNow = tOf(p0);

  const render = (t) => {
    for (let k = 0; k <= N; k++) {
      const q = at(k / N, t);
      ys[k] = q.y;
      ls[k] = q.l;
      rs[k] = q.r;
    }
    if (topLeads) for (let k = N - 1; k >= 0; k--) ys[k] = Math.min(ys[k], ys[k + 1] - gap);
    else for (let k = 1; k <= N; k++) ys[k] = Math.max(ys[k], ys[k - 1] + gap);

    const left = [], right = [];
    for (let i = 0; i < N; i++) {
      strips[i].el.style.transform = quad(W.width, sh, [ls[i], ys[i], rs[i], ys[i], rs[i + 1], ys[i + 1], ls[i + 1], ys[i + 1]]);
    }
    for (let k = 0; k <= N; k++) {
      left.push(`${ls[k].toFixed(2)}px ${ys[k].toFixed(2)}px`);
      right.push(`${rs[k].toFixed(2)}px ${ys[k].toFixed(2)}px`);
    }
    layer.style.clipPath = `polygon(${left.concat(right.reverse()).join(", ")})`;
  };

  // Place the strips before the first paint, then swap the real window out.
  render(tNow);
  document.body.appendChild(outer);
  if (paneTop) strips.forEach((s) => { const p = s.clone.querySelector(".cw-pane"); if (p) p.scrollTop = paneTop; });
  win.style.visibility = "hidden";

  let start = null;
  let raf = 0;
  let cancelled = false;

  const cleanup = () => outer.parentNode && outer.parentNode.removeChild(outer);
  const frame = (now) => {
    if (cancelled) return;
    // The clock starts on the first painted frame, so the cost of building the
    // snapshot never eats into the motion (that was the "stuck" start).
    if (start === null) start = now - p0 * dur;
    const p = clamp((now - start) / dur);
    tNow = tOf(p);
    render(tNow);
    if (p < 1) {
      raf = requestAnimationFrame(frame);
      return;
    }
    if (opening) {
      win.style.visibility = "";
      const shadow = getComputedStyle(win).boxShadow;
      win.animate?.(
        [
          { transform: "scale(1.006)", boxShadow: "0 0 0 1px rgba(0,0,0,0.06)" },
          { transform: "scale(1)", boxShadow: shadow },
        ],
        { duration: 260, easing: "cubic-bezier(.22,1,.36,1)" }
      );
    }
    cleanup();
    finish();
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
    cleanup();
    win.style.visibility = "";
    return tNow;
  };
}

/* ───────────── illustrations ───────────── */

const dot = { width: 8, height: 8, borderRadius: 9999, backgroundColor: "#DDD8CB" };

function Browser({ m, children }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white" style={{ border: "1px solid #E6E4DC", boxShadow: "0 18px 40px -26px rgba(0,0,0,0.35)" }}>
      <div className="flex items-center gap-1.5 h-7 px-2.5" style={{ backgroundColor: "#F6F4EE", borderBottom: `1px solid ${RULE}` }}>
        <span style={dot} />
        <span style={dot} />
        <span style={dot} />
        <span className="ml-2 flex-auto h-3.5 rounded-full bg-white pl-2 overflow-hidden whitespace-nowrap" style={{ ...mono, fontSize: 9, lineHeight: "14px", color: "#9a9a9a" }}>
          {m.url}
        </span>
      </div>
      <div className="p-3.5" style={{ backgroundColor: m.bg }}>
        <div className="flex items-center justify-between">
          <span style={{ width: 44, height: 8, borderRadius: 4, backgroundColor: m.accent }} />
          <span className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 20, height: 5, borderRadius: 3, backgroundColor: m.line }} />
            ))}
          </span>
        </div>
        {children}
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ height: 46, borderRadius: 6, backgroundColor: m.tile }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MockSingle({ m }) {
  return (
    <Browser m={m}>
      <div className="mt-4 p-3.5 rounded-lg" style={{ backgroundColor: m.hero }}>
        <div style={{ height: 9, width: "64%", borderRadius: 3, backgroundColor: m.ink }} />
        <div style={{ marginTop: 6, height: 9, width: "40%", borderRadius: 3, backgroundColor: m.ink, opacity: 0.75 }} />
        <div style={{ marginTop: 12, width: 64, height: 18, borderRadius: 9999, backgroundColor: "#F5C200" }} />
      </div>
    </Browser>
  );
}

function MockBefore({ m }) {
  return (
    <Browser m={m}>
      <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: m.hero }}>
        <div style={{ height: 9, width: "58%", borderRadius: 3, backgroundColor: m.ink }} />
        <div className="flex gap-1.5 mt-2.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ width: 36, height: 14, borderRadius: 4, backgroundColor: m.line }} />
          ))}
        </div>
      </div>
    </Browser>
  );
}

function MockAfter({ m }) {
  return (
    <Browser m={m}>
      <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: m.hero }}>
        <div className="flex items-center gap-2 h-[30px] px-2.5 rounded-full bg-white" style={{ border: "2px solid #F5C200" }}>
          <span style={{ width: 10, height: 10, borderRadius: 9999, border: "2px solid #000" }} />
          <span style={{ width: "52%", height: 6, borderRadius: 3, backgroundColor: "#E6E4DC" }} />
        </div>
        <div className="flex gap-1.5 mt-2.5">
          <span style={{ width: 54, height: 12, borderRadius: 9999, backgroundColor: "#FFF6D6" }} />
          <span style={{ width: 54, height: 12, borderRadius: 9999, backgroundColor: "#FFF6D6" }} />
        </div>
      </div>
    </Browser>
  );
}

const capLabel = { ...mono, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase" };

/* ───────────── sidebar toggle ───────────── */

// Matches the 760px breakpoint in globals.css where the sidebar becomes a drawer.
const MOBILE_Q = "(max-width: 760px)";
const subscribeMobile = (cb) => {
  const mq = window.matchMedia(MOBILE_Q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useIsMobile = () =>
  useSyncExternalStore(subscribeMobile, () => window.matchMedia(MOBILE_Q).matches, () => false);

const iconProps = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" };

function ChatIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconProps}>
      <path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" {...iconProps}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function ChevronIcon({ open }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" {...iconProps} className="cw-chev" style={{ rotate: open ? "180deg" : "0deg" }}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function SidebarIcon({ open }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="3.5" width="15" height="13" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <line x1="12.5" y1="3.5" x2="12.5" y2="16.5" stroke="currentColor" strokeWidth="1.6" />
      <rect className="cw-toggle-fill" x="13.3" y="4.3" width="3.4" height="11.4" rx="1.6" fill="currentColor" style={{ opacity: open ? 1 : 0 }} />
    </svg>
  );
}

/* ───────────── views ───────────── */

function Guide({ cat, catIdx, link, setLink, onOpenItem, onContact }) {
  return (
    <div className="cw-guide relative flex flex-col justify-center box-border min-h-full max-w-[680px] mx-auto pt-2 pb-6">
      <h1 className="m-0 text-[44px] leading-[52px] font-black tracking-[-1.8px] text-black">
        {cat.welcome[0]}
        <span className="px-1" style={{ backgroundImage: "linear-gradient(transparent 62%, rgba(245,194,0,0.55) 62%)", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>
          {cat.welcome[1]}
        </span>
      </h1>
      <p className="mt-4 mb-0 max-w-[560px] text-[18px] leading-[29px] text-[#555]">
        Each project in the list is a two-minute read: the problem, the decision I made, and the result.
      </p>
      <p className="mt-11 mb-0 text-[12px] tracking-[2px] uppercase text-[#767676]" style={mono}>
        Not sure which to open? Start from your problem
      </p>
      <ul className="mt-3 mb-0 p-0 list-none" style={{ borderTop: `1px solid ${RULE}` }}>
        {cat.items.map((it, j) => (
          <li key={it.title}>
            <button
              type="button"
              className={`cw-q flex items-center justify-between gap-5 box-border w-full min-h-[84px] px-1.5 py-[18px] border-0 bg-transparent cursor-pointer text-left text-black ${link?.from === "item" && link.k === j ? "is-linked" : ""}`}
              style={{ borderBottom: `1px solid ${RULE}`, font: "inherit" }}
              onMouseEnter={() => setLink({ from: "q", k: j })}
              onMouseLeave={() => setLink(null)}
              onClick={() => onOpenItem(catIdx, j)}
            >
              <span className="flex flex-col gap-[7px] min-w-0">
                <span className="cw-q-text text-[22px] leading-[28px] font-extrabold tracking-[-0.5px]">{it.problem}</span>
                <span className="flex flex-wrap items-center gap-2.5 text-[#6e6e6e]" style={capLabel}>
                  <span className="text-black">{it.title}</span>
                  {it.tag && <span className="text-[#767676]">· {it.tag}</span>}
                </span>
              </span>
              <span className="flex items-center gap-3.5 shrink-0">
                {it.hasResult && <span className="cw-q-res text-[15px] leading-[21px] font-extrabold text-black text-right">{it.facts[2].v}</span>}
                <span aria-hidden="true" className="cw-q-go flex items-center justify-center w-10 h-10 rounded-full text-[16px] font-extrabold" style={{ border: "1px solid #E6E4DC" }}>
                  →
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-7 mb-0 text-[16px] leading-6">
        <span className="text-[#767676]">Not listed?</span>{" "}
        <button type="button" className="cw-link p-0 border-0 bg-transparent cursor-pointer font-extrabold text-black" style={{ font: "inherit", fontWeight: 800, borderBottom: "2px solid #F5C200" }} onClick={onContact}>
          Tell me about yours <span aria-hidden="true">→</span>
        </button>
      </p>
    </div>
  );
}

function Article({ art, next, onNext, onContact }) {
  return (
    <div className="relative max-w-[680px] mx-auto">
      <h1 className="cw-title m-0 text-[60px] leading-[62px] font-black tracking-[-2.6px] text-black">{art.title}</h1>
      <p className="flex flex-wrap items-center gap-3.5 mt-3.5 mb-0 text-[12px] tracking-[2px] uppercase text-[#767676]" style={mono}>
        <span>{art.status}</span>
        {art.url && (
          <a href={art.url} target="_blank" rel="noopener noreferrer" className="cw-visit inline-flex items-center gap-1.5 pb-0.5 text-black no-underline" style={{ borderBottom: "2px solid #F5C200" }}>
            Visit {art.urlLabel} <span aria-hidden="true">↗</span>
          </a>
        )}
      </p>
      <p className="mt-7 mb-0 text-[21px] leading-[33px] sm:text-[23px] sm:leading-[36px] font-medium tracking-[-0.3px] text-[#111]">{art.standfirst}</p>

      <dl className="grid grid-cols-3 mt-9 mb-0 pt-5" style={{ borderTop: `1px solid ${RULE}` }}>
        {art.facts.map((f) => (
          <div key={f.k} className="pr-4">
            <dt className="text-[#767676]" style={{ ...capLabel, fontSize: 11 }}>
              {f.k}
            </dt>
            <dd className="mt-2 mb-0 ml-0 text-[17px] leading-[23px] font-extrabold text-black">{f.v}</dd>
          </div>
        ))}
      </dl>

      <figure className="mt-11 mb-0 mx-0">
        {art.beforeAfter ? (
          <div className="cw-ba flex gap-4">
            <div className="flex-1 min-w-0">
              <div className="mb-2 text-[#767676]" style={capLabel}>Before · menus first</div>
              <MockBefore m={art.mock} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="mb-2 text-black" style={capLabel}>After · search first</div>
              <MockAfter m={art.mock} />
            </div>
          </div>
        ) : (
          <MockSingle m={art.mock} />
        )}
        <figcaption className="flex items-center gap-2.5 mt-3 text-[14px] leading-[21px] text-[#6e6e6e]">
          <span className="inline-flex items-center px-2 py-[3px] rounded-full shrink-0" style={{ ...mono, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", border: "1px dashed #C9A400", color: "#8a6a00", backgroundColor: "#FFFBEA" }}>
            Illustration
          </span>
          <span>{art.caption}</span>
        </figcaption>
      </figure>

      <div className="flex flex-col gap-9 mt-12 pt-10" style={{ borderTop: `1px solid ${RULE}` }}>
        {art.sections.map((s) => (
          <section key={s.h}>
            <h2 className="m-0 text-[24px] leading-[30px] font-extrabold tracking-[-0.6px] text-black">{s.h}</h2>
            <p className="mt-2.5 mb-0 text-[18px] leading-[31px] text-[#333]">{s.p}</p>
          </section>
        ))}
      </div>

      <div className="mt-10 px-6 py-[22px]" style={{ borderLeft: "3px solid #000", backgroundColor: "#FAF9F5", borderRadius: "0 14px 14px 0" }}>
        <span className="text-black" style={{ ...capLabel, letterSpacing: 2 }}>The detail that mattered</span>
        <p className="mt-2.5 mb-0 text-[18px] leading-[30px] text-[#222]">{art.detail}</p>
      </div>

      <aside className="mt-12 px-[30px] py-8 rounded-[20px]" style={{ backgroundColor: "#FFF6D6" }}>
        <div style={{ ...capLabel, letterSpacing: 2.5, color: "#8a6a00" }}>Outcome</div>
        <div className="mt-3 text-[34px] leading-[38px] sm:text-[42px] sm:leading-[46px] font-black tracking-[-1.5px] text-black">{art.outcomeBig}</div>
        <p className="mt-3 mb-0 text-[18px] leading-[29px] text-[#333]">{art.outcomeNote}</p>
      </aside>

      {art.quote && (
        <figure className="mt-10 mb-0 mx-0 p-0">
          <span className="text-[#767676]" style={{ ...capLabel, letterSpacing: 2 }}>Client voice</span>
          <blockquote className="mt-3.5 mb-0 mx-0 text-[24px] leading-[36px] font-semibold tracking-[-0.3px] text-[#111]">“{art.quote}”</blockquote>
          {art.quoteBy && <figcaption className="mt-3 text-[15px] leading-[22px] text-[#6e6e6e]">{art.quoteBy}</figcaption>}
        </figure>
      )}

      <div className="cw-ask flex items-center gap-3.5 mt-11 px-[22px] py-5 rounded-[20px] bg-white" style={{ border: `1px solid ${RULE}` }}>
        <Avatar size={48} />
        <span className="ct-q" style={{ fontSize: 16 }}>
          Facing something like this?
        </span>
        <button
          type="button"
          className="cw-ask-btn ml-auto inline-flex items-center gap-2 h-[46px] px-[22px] border-0 rounded-full cursor-pointer text-black"
          style={{ font: "inherit", fontSize: 15, fontWeight: 800, backgroundColor: "#F0C020" }}
          onClick={onContact}
        >
          <ChatIcon /> Let&apos;s Talk
        </button>
      </div>

      <button
        type="button"
        className="cw-next flex items-center justify-between gap-4 box-border w-full mt-10 pt-[22px] border-0 rounded-none bg-transparent cursor-pointer text-left text-black"
        style={{ borderTop: `1px solid ${RULE}`, font: "inherit" }}
        onClick={onNext}
      >
        <span className="flex flex-col gap-1">
          <span className="text-[#767676]" style={capLabel}>Next</span>
          <span className="text-[22px] leading-[28px] font-extrabold tracking-[-0.4px]">{next.label}</span>
        </span>
        <span aria-hidden="true" className="cw-next-arrow text-[24px] font-extrabold">→</span>
      </button>
    </div>
  );
}

/* ───────────── window ───────────── */

export default function CaseWindow({ cat: ci, art: ai, getOrigin, onOpenItem, onClosed }) {
  const winRef = useRef(null);
  const paneRef = useRef(null);
  const barRef = useRef(null);
  const cancelRef = useRef(null);
  const closingRef = useRef(false);
  const [titleOn, setTitleOn] = useState(false);
  const [link, setLink] = useState(null);
  const [talk, setTalk] = useState(null); // null | prefill string while the contact popup is open
  // Sidebar: open by default on desktop, closed (drawer) by default on mobile.
  const isMobile = useIsMobile();
  const [deskNav, setDeskNav] = useState(true);
  const [mobNav, setMobNav] = useState(false);
  const navOpen = isMobile ? mobNav : deskNav;
  const toggleNav = () => (isMobile ? setMobNav((v) => !v) : setDeskNav((v) => !v));
  const [folderMenu, setFolderMenu] = useState(false);
  // Same rule as opening a folder from the grid: a one-project folder opens on
  // that story, otherwise on the folder's guide.
  const switchFolder = (k) => {
    setFolderMenu(false);
    if (k === ci) return;
    if (isMobile) setMobNav(false);
    onOpenItem(k, WORK[k].items.length === 1 ? 0 : null);
  };

  const cat = WORK[ci];
  const art = ai === null ? null : cat.items[ai];

  // Next case study: the next one in this folder, else the first of the next folder.
  const sameCat = ai !== null && ai + 1 < cat.items.length;
  const nCi = sameCat ? ci : (ci + 1) % WORK.length;
  const nAi = sameCat ? ai + 1 : 0;
  const next = { label: nCi === ci ? WORK[nCi].items[nAi].title : `${WORK[nCi].items[nAi].title} — ${WORK[nCi].title}` };

  // Open: pour the window out of the folder.
  useLayoutEffect(() => {
    cancelRef.current = genie(winRef.current, getOrigin(ci), true);
    winRef.current?.focus({ preventScroll: true });
    return () => cancelRef.current && cancelRef.current();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lock page scroll while open.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // New article: back to the top. (The resulting scroll event clears `titleOn`.)
  useEffect(() => {
    if (paneRef.current) paneRef.current.scrollTop = 0;
    if (barRef.current) barRef.current.style.width = "0%";
  }, [ci, ai]);

  const close = (after) => {
    if (closingRef.current) return;
    closingRef.current = true;
    // If it is still opening, close from where it is right now.
    const at = cancelRef.current ? cancelRef.current() : 1;
    document.querySelector(".cw-scrim")?.animate?.([{ opacity: 1 }, { opacity: 0 }], { duration: Math.max(160, GENIE_CLOSE_MS * at), easing: "ease-in", fill: "both" });
    cancelRef.current = genie(
      winRef.current,
      getOrigin(ci),
      false,
      () => {
        onClosed();
        if (typeof after === "function") after();
      },
      at
    );
  };

  // Open the contact popup on top of the story (the window stays open),
  // pre-filled with the story being read.
  const goContact = () => setTalk(art ? `About the ${art.title} story: ` : "");

  useEffect(() => {
    // Escape closes the popup first, then the folder menu, then the mobile drawer, then the window.
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (talk !== null) setTalk(null);
      else if (folderMenu) setFolderMenu(false);
      else if (isMobile && mobNav) setMobNav(false);
      else close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onPaneScroll = (e) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    if (barRef.current) barRef.current.style.width = `${max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0}%`;
    const on = el.scrollTop > 150;
    if (on !== titleOn) setTitleOn(on);
  };

  const headOn = titleOn || !art;

  return createPortal(
    <>
      <button type="button" className="cw-scrim block p-0 border-0 cursor-default fixed inset-0 z-[2000]" style={{ backgroundColor: "rgba(17,17,17,0.16)" }} aria-label="Close window" tabIndex={-1} onClick={() => close()} />
      <div
        ref={winRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${cat.title} folder`}
        tabIndex={-1}
        className={`cw-win ${navOpen ? "nav-open" : "nav-closed"} fixed left-1/2 top-1/2 z-[2001] box-border flex flex-col overflow-hidden rounded-[22px] bg-white text-[#111] outline-none`}
        style={{
          width: "min(1200px, calc(100vw - 96px))",
          height: "min(1040px, calc(100dvh - 40px))",
          translate: "-50% -50%",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.06), 0 40px 100px -30px rgba(0,0,0,0.45), 0 12px 30px -12px rgba(0,0,0,0.18)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <header className="relative shrink-0 grid grid-cols-[1fr_auto_1fr] items-center gap-4 box-border h-[60px] pl-4 pr-3 bg-white" style={{ borderBottom: `1px solid ${RULE}` }}>
          <span aria-hidden="true" />
          <div
            aria-live="polite"
            className="min-w-0 max-w-[46vw] overflow-hidden text-ellipsis whitespace-nowrap text-[15px] font-extrabold tracking-[-0.2px] text-black"
            style={{ opacity: headOn ? 1 : 0, translate: `0 ${headOn ? "0px" : "6px"}`, transition: "opacity .25s ease, translate .3s cubic-bezier(.22,1,.36,1)" }}
          >
            {art ? art.title : cat.title}
          </div>
          <div className="justify-self-end flex items-center gap-1.5">
            <button type="button" className="cw-talk inline-flex items-center gap-2 min-h-10 px-4 rounded-full border-0 cursor-pointer text-black" style={{ font: "inherit", fontSize: 14, fontWeight: 800, backgroundColor: "#F5C200" }} onClick={goContact}>
              <ChatIcon />
              Let&apos;s talk
            </button>
            <button
              type="button"
              className="cw-toggle inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full border-0 bg-transparent cursor-pointer text-black"
              aria-label={navOpen ? "Hide project list" : "Show project list"}
              aria-expanded={navOpen}
              aria-controls="cw-nav"
              title={navOpen ? "Hide project list" : "Show project list"}
              onClick={toggleNav}
            >
              <SidebarIcon open={navOpen} />
            </button>
            <span aria-hidden="true" className="w-px h-[22px] mx-1" style={{ backgroundColor: RULE }} />
            <button
              type="button"
              className="cw-close inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full border-0 bg-transparent cursor-pointer text-black"
              aria-label="Close"
              title="Close (Esc)"
              onClick={() => close()}
            >
              <CloseIcon />
            </button>
          </div>
          <div aria-hidden="true" className="absolute left-0 right-0 -bottom-px h-0.5">
            <div ref={barRef} className="h-full" style={{ width: "0%", backgroundColor: "#F5C200", transition: "width .12s linear" }} />
          </div>
        </header>

        <div className="cw-body relative flex flex-auto min-h-0">
          {isMobile && mobNav && (
            <button type="button" className="cw-nav-scrim absolute inset-0 z-[4] block p-0 border-0 cursor-default" style={{ backgroundColor: "rgba(17,17,17,0.18)" }} aria-label="Hide project list" tabIndex={-1} onClick={() => setMobNav(false)} />
          )}
          <nav id="cw-nav" aria-label={`Projects in ${cat.title}`} className="cw-nav box-border overflow-hidden" style={{ backgroundColor: "#FCFBF8", borderLeft: `1px solid ${RULE}` }}>
            <div className="cw-nav-in box-border h-full overflow-y-auto px-3.5 pt-7 pb-6">
            <div className="pb-4">
              <button
                type="button"
                className="cw-folder flex items-center justify-between gap-2 box-border w-full h-11 pl-3 pr-2.5 rounded-xl cursor-pointer bg-white text-left text-black"
                style={{ font: "inherit", border: "1px solid #E6E4DC" }}
                aria-expanded={folderMenu}
                aria-controls="cw-folders"
                onClick={() => setFolderMenu((v) => !v)}
              >
                <span className="min-w-0 truncate text-[17px] leading-6 font-black tracking-[-0.3px]">{cat.title}</span>
                <ChevronIcon open={folderMenu} />
              </button>
              {folderMenu && (
                <ul id="cw-folders" aria-label="Switch folder" className="cw-folders mt-1.5 mb-0 p-1 list-none rounded-xl bg-white" style={{ border: "1px solid #E6E4DC", boxShadow: "0 14px 30px -18px rgba(0,0,0,0.3)" }}>
                  {WORK.map((w, k) => (
                    <li key={w.title}>
                      <button
                        type="button"
                        className="cw-folder-opt flex items-center justify-between gap-2 box-border w-full px-2.5 py-2 border-0 rounded-lg cursor-pointer bg-transparent text-left text-[14px] leading-5 font-bold text-[#222]"
                        style={{ font: "inherit", fontSize: 14, fontWeight: k === ci ? 800 : 700 }}
                        aria-current={k === ci ? "true" : undefined}
                        onClick={() => switchFolder(k)}
                      >
                        <span className="flex flex-col min-w-0">
                          <span className="truncate">{w.title}</span>
                          <span className="truncate text-[12px] leading-4 font-medium text-[#767676]">{w.sub}</span>
                        </span>
                        {k === ci && <span aria-hidden="true" className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#F5C200" }} />}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex flex-col gap-0.5">
              {cat.items.map((it, j) => {
                const cur = j === ai;
                return (
                  <button
                    key={it.title}
                    type="button"
                    className={`cw-item block box-border w-full px-3 py-2.5 border-0 rounded-[10px] cursor-pointer text-left text-[15px] leading-5 font-bold text-[#222] ${link?.from === "q" && link.k === j ? "is-linked" : ""}`}
                    style={{ font: "inherit", fontSize: 15, fontWeight: 700, backgroundColor: cur ? "#FFF6D6" : "transparent" }}
                    aria-current={cur ? "true" : undefined}
                    onMouseEnter={() => setLink({ from: "item", k: j })}
                    onMouseLeave={() => setLink(null)}
                    onClick={() => {
                      if (isMobile) setMobNav(false);
                      onOpenItem(ci, j);
                    }}
                  >
                    {it.title}
                  </button>
                );
              })}
            </div>
            </div>
          </nav>

          <article ref={paneRef} onScroll={onPaneScroll} className="cw-pane relative min-w-0 box-border max-h-full overflow-y-auto px-16 pt-14 pb-[72px] bg-white" style={{ flex: "1 1 0%" }}>
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-0 h-80 pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.045) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
                WebkitMaskImage: "linear-gradient(to bottom, #000 0, transparent 100%)",
                maskImage: "linear-gradient(to bottom, #000 0, transparent 100%)",
              }}
            />
            {art ? (
              <Article art={art} next={next} onNext={() => onOpenItem(nCi, nAi)} onContact={goContact} />
            ) : (
              <Guide cat={cat} catIdx={ci} link={link} setLink={setLink} onOpenItem={onOpenItem} onContact={goContact} />
            )}
          </article>
        </div>
      </div>
      {talk !== null && <TalkPopup prefill={talk} onClose={() => setTalk(null)} />}
    </>,
    document.body
  );
}
