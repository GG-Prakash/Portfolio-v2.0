"use client";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#clients", label: "Clients" },
  { href: "#contact", label: "Contact" },
];

const SOCIAL = [
  { href: "https://wa.me/919384707189", label: "WhatsApp" },
  { href: "mailto:mailofggprakash@gmail.com", label: "Email" },
  { href: "https://www.linkedin.com/in/gg-prakash", label: "LinkedIn" },
  { href: "https://github.com/GG-Prakash", label: "GitHub" },
];

export default function SiteFooter() {
  return (
    <footer className="w-full box-border px-4 sm:px-12 pt-14 pb-8 bg-black text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-[1180px] mx-auto flex flex-col sm:flex-row justify-between items-start gap-10">
        <div className="flex flex-col gap-3.5">
          <p className="m-0 text-[26px] font-bold tracking-[-0.5px]" style={{ fontFamily: "Sora, sans-serif" }}>
            Gnanaprakash G
          </p>
          <span className="inline-flex items-center gap-2 w-fit px-3.5 py-1.5 rounded-full text-[11px] tracking-[2px] uppercase" style={{ border: "1px solid rgba(240,192,32,0.5)", color: "#F0C020", fontFamily: "'DM Mono', monospace" }}>
            <span className="w-[7px] h-[7px] rounded-full" style={{ backgroundColor: "#22C55E" }} />
            Taking new clients
          </span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] pt-2">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-[#c8c8c8] hover:text-white no-underline">
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="max-w-[1180px] mx-auto mt-12 pt-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-[13px] text-[#969696]" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
        <span>© {new Date().getFullYear()} Gnanaprakash G</span>
        <span className="flex flex-wrap gap-6">
          {SOCIAL.map((s) => (
            <a key={s.label} href={s.href} className="text-[#969696] hover:text-white no-underline" {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
              {s.label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
