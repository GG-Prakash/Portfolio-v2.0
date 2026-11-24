"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Intro() {
  return (
    <section
      id="about"
      className="relative z-[31] w-full box-border overflow-hidden px-4 sm:px-12 pt-12 lg:pt-[72px] pb-14 lg:-mt-[min(110px,7.2vw)] scroll-mt-20"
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
        <motion.div
          {...fadeUp()}
          className="inline-flex flex-wrap justify-center items-center gap-3.5 py-2.5 pl-2.5 pr-[22px] rounded-[28px] sm:rounded-full bg-white"
          style={{ border: "1px solid #E6E4DC", boxShadow: "0 8px 24px -16px rgba(0,0,0,0.25)" }}
        >
          <span className="px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[2.5px] text-black" style={{ backgroundColor: "#F5C200", fontFamily: "'DM Mono', monospace" }}>
            Who I am
          </span>
          <span className="text-[18px] font-black tracking-[-0.3px] text-black">GNANAPRAKASH G</span>
          <span className="text-[11px] uppercase tracking-[2.2px] text-[#767676]" style={{ fontFamily: "'DM Mono', monospace" }}>
            Strategy · Decisions · Execution
          </span>
        </motion.div>

        <motion.h2 {...fadeUp(0.05)} className="mt-10 mb-0 text-[44px] leading-[48px] sm:text-[60px] sm:leading-[62px] lg:text-[76px] lg:leading-[78px] font-black tracking-[-2px] lg:tracking-[-3.2px] text-black">
          An owner&apos;s eye.
          <br />
          <span style={{ color: "#F5C200" }}>A builder&apos;s hands.</span>
        </motion.h2>

        <motion.p {...fadeUp(0.1)} className="mx-auto mt-11 mb-0 max-w-[860px] text-[21px] leading-[33px] lg:text-[26px] lg:leading-[40px] font-medium tracking-[-0.4px] text-[#111]">
          I work at the intersection of{" "}
          <strong
            className="font-black text-black px-1"
            style={{
              backgroundImage: "linear-gradient(transparent 62%, rgba(245,194,0,0.55) 62%)",
              WebkitBoxDecorationBreak: "clone",
              boxDecorationBreak: "clone",
            }}
          >
            business, strategy and technology
          </strong>{" "}
          — helping businesses identify what needs to improve and turning those opportunities into practical digital solutions.
        </motion.p>

        <motion.p {...fadeUp(0.15)} className="mx-auto mt-[22px] mb-0 max-w-[760px] text-[17px] leading-[28px] lg:text-[18px] lg:leading-[30px] text-[#555]">
          Before building anything, I focus on understanding the business, its customers and the challenges behind its current processes. From defining the right
          direction to developing and delivering the solution, I take ownership of the process.
        </motion.p>

        <motion.div {...fadeUp(0.2)} className="inline-block mt-10 px-7 py-[18px] rounded-2xl text-[18px] lg:text-[20px] leading-[30px] font-extrabold text-black" style={{ backgroundColor: "#FFF6D6" }}>
          <span style={{ color: "#A07A00" }}>The goal is simple:</span> build things that solve real problems and create measurable business value.
        </motion.div>

        <motion.div {...fadeUp(0.25)} className="flex flex-wrap justify-center items-center gap-7 mt-10">
          <a href="#work" className="inline-flex items-center gap-2.5 pb-1 text-black no-underline text-[18px] font-extrabold" style={{ borderBottom: "3px solid #F5C200" }}>
            See the work →
          </a>
          <span className="inline-flex items-center gap-2.5 text-[12px] tracking-[2px] uppercase text-[#6b5300]" style={{ fontFamily: "'DM Mono', monospace" }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#22C55E" }} />
            Taking new projects
          </span>
        </motion.div>
      </div>
    </section>
  );
}
