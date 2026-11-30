"use client";

import { useRef } from "react";
import { useGSAP, revealOnScroll } from "@/lib/gsap";
import { Card, CardContent } from "@/components/ui/card";

const CLIENTS = [
  {
    tag: "01 · Service businesses",
    title: "Your site should bring enquiries, not just sit there.",
    outcome: "→ More qualified leads",
    card: { backgroundColor: "#F0C020", color: "#000" },
    tagColor: "rgba(0,0,0,0.6)",
    rule: "rgba(0,0,0,0.15)",
  },
  {
    tag: "02 · Online stores",
    title: "Shoppers drop off before they buy.",
    outcome: "→ Fewer drop-offs, more orders",
    card: { backgroundColor: "#000", color: "#fff" },
    tagColor: "#F0C020",
    outcomeColor: "#F0C020",
    rule: "rgba(255,255,255,0.15)",
  },
  {
    tag: "03 · Studios & creatives",
    title: "Your work is great. Your site doesn't show it.",
    outcome: "→ A portfolio that books clients",
    card: { backgroundColor: "#fff", color: "#000", border: "1.5px solid #E6E4DC" },
    tagColor: "#767676",
    rule: "#ECEAE3",
  },
  {
    tag: "04 · Heritage & community",
    title: "Content grows faster than one team can manage.",
    outcome: "→ A site your community helps build",
    card: { backgroundColor: "#F6F5F1", color: "#000" },
    tagColor: "#707070",
    rule: "#E2E0D8",
  },
];

export default function Clients() {
  const grid = useRef(null);

  useGSAP(() => revealOnScroll(grid.current.children), { scope: grid });

  return (
    <section
      id="clients"
      className="relative w-full box-border overflow-hidden px-4 sm:px-12 py-20 lg:py-28 bg-white scroll-mt-20"
      style={{ fontFamily: "'DM Sans', sans-serif", color: "#111" }}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none text-[90px] lg:text-[180px] tracking-[-8px]"
        style={{ fontFamily: "Sora, sans-serif", fontWeight: 900, color: "rgba(0,0,0,0.028)" }}
      >
        CLIENTS
      </div>
      <div className="relative max-w-[1280px] mx-auto">
        <div className="text-center mb-14">
          <p className="mt-0 mb-[18px] text-[13px] tracking-[4px] uppercase" style={{ fontFamily: "'DM Mono', monospace", color: "#8A6A00" }}>
            Ideal clients
          </p>
          <h2 className="m-0 text-[44px] leading-[48px] lg:text-[64px] lg:leading-[66px] font-black tracking-[-2.4px] text-black">
            Who I help <span style={{ color: "#F0C020" }}>grow.</span>
          </h2>
          <p className="mt-[18px] mb-0 text-[19px] text-[#666]">Businesses where the website has to earn its keep.</p>
        </div>
        <div ref={grid} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CLIENTS.map((c) => (
            <Card
              key={c.tag}
              className="gap-0 box-border px-7 py-8 rounded-3xl ring-0 text-base min-h-[300px] lg:min-h-[330px]"
              style={c.card}
            >
              <CardContent className="flex flex-col flex-1 p-0">
                <span className="text-[12px] tracking-[2px] uppercase" style={{ fontFamily: "'DM Mono', monospace", color: c.tagColor }}>
                  {c.tag}
                </span>
                <h3 className="mt-[22px] mb-3.5 text-[26px] leading-[31px] font-extrabold tracking-[-0.6px]">{c.title}</h3>
                <p className="mt-auto mb-0 pt-[18px] text-[16px] font-bold" style={{ borderTop: `1px solid ${c.rule}`, color: c.outcomeColor }}>
                  {c.outcome}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
