"use client";

import { useRef } from "react";
import { useGSAP, revealOnScroll } from "@/lib/gsap";

// Yellow marker underline behind a phrase.
const highlight = {
  backgroundImage: "linear-gradient(transparent 62%, rgba(245,194,0,0.55) 62%)",
  WebkitBoxDecorationBreak: "clone",
  boxDecorationBreak: "clone",
};

// .t-h2 and .t-body were taken from this section's sizes; Contact and FAQ use the same classes.
const copy = "t-body m-0";

export default function Intro() {
  const root = useRef(null);

  useGSAP(
    () => {
      revealOnScroll(root.current.querySelectorAll("[data-reveal]"), { y: 24, stagger: 0.05, start: "top bottom-=80" });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="about"
      className="relative z-[31] w-full box-border overflow-hidden px-4 sm:px-12 pt-0 lg:pt-[min(90px,5.9vw)] pb-14 lg:pb-20 -mt-3 lg:-mt-[min(110px,7.2vw)] scroll-mt-20 lg:scroll-mt-0"
      style={{ fontFamily: "'DM Sans', sans-serif", color: "#111" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          backgroundPosition: "left bottom",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 180px)",
          maskImage: "linear-gradient(to bottom, transparent 0, #000 180px)",
        }}
      />
      <div className="relative max-w-[920px] mx-auto text-center">
        {/* Name + tagline from the "v3 - 7 copy 3" board (72px name, 32px tagline on desktop). */}
        <h2 data-reveal className="t-h2 m-0">
          GNANAPRAKASH
        </h2>
        <p data-reveal className="mt-3.5 mb-0 text-[22px] leading-[30px] sm:text-[26px] sm:leading-[34px] lg:text-[32px] lg:leading-[40px] font-bold tracking-[-0.02em] text-black">
          An owner&apos;s eye. <span style={{ color: "#B08600" }}>A builder&apos;s hands.</span>
        </p>

        {/* From the "v3 - 7 copy 2" board: 22px / 36px copy on desktop, 780px column. */}
        <div className="flex flex-col gap-6 max-w-[860px] mx-auto mt-14">
          <p data-reveal className={copy}>
            Hi, I&apos;m a product developer. I build{" "}
            <strong className="font-extrabold text-black px-1" style={highlight}>
              for people and for the businesses behind them
            </strong>
            : I work out what really needs to change, decide what comes first, and ship it myself, from the first decision to launch.
          </p>
          <p data-reveal className={copy}>
            I&apos;ve done this for <strong className="font-extrabold text-black">Ramraj Cotton</strong> and{" "}
            <strong className="font-extrabold text-black">Culture of India</strong> in e-commerce, and for{" "}
            <strong className="font-extrabold text-black">Land of Kovils</strong>, a documentation platform for temples.
          </p>
        </div>

        <div
          data-reveal
          className="inline-block mt-10 px-7 py-[18px] rounded-2xl text-[19px] lg:text-[22px] leading-[32px] font-extrabold text-black"
          style={{ backgroundColor: "#FFF6D6" }}
        >
          <span style={{ color: "#A07A00" }}>What I believe:</span> the right decision matters more than the most features.
        </div>

        <p data-reveal className={`${copy} mx-auto mt-10 max-w-[860px]`}>
          <strong className="font-extrabold text-black px-1" style={highlight}>
            Open a folder
          </strong>{" "}
          to see the problem, the decision and what changed.
        </p>
      </div>
    </section>
  );
}
