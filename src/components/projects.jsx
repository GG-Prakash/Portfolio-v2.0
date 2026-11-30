"use client";

import { useState, useRef } from "react";
import { gsap, Flip, useGSAP, prefersReducedMotion, revealOnScroll } from "@/lib/gsap";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

/* ─── project data ─── */
const projectsData = [
  {
    id: 1,
    category: "web",
    catLabel: "Web Development",
    title: "Commerce Dashboard",
    stack: ["React", "Node.js", "PostgreSQL"],
    footer: "Analytics platform",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2">
        <path d="M3 12h18M3 6h18M3 18h18" />
      </svg>
    ),
  },
  {
    id: 2,
    category: "cloud",
    catLabel: "Cloud",
    title: "Deploy Pipeline",
    stack: ["AWS", "Terraform", "Jenkins"],
    footer: "CI/CD automation",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2">
        <path d="M12 3v18M3 12h18" />
      </svg>
    ),
  },
  {
    id: 3,
    category: "web",
    catLabel: "Web Development",
    title: "Portfolio CMS",
    stack: ["Next.js", "Framer Motion", "Sanity"],
    footer: "Headless site",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    id: 4,
    category: "cloud",
    catLabel: "Cloud",
    title: "Container Orchestration",
    stack: ["Kubernetes", "Docker", "Grafana"],
    footer: "Microservices suite",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 10h16M10 4v16" />
      </svg>
    ),
  },
  {
    id: 5,
    category: "web",
    catLabel: "Web Development",
    title: "Booking Platform UI",
    stack: ["React", "TypeScript", "Tailwind"],
    footer: "Cinema booking app",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2">
        <path d="M4 4h16v16H4z" />
        <path d="M9 9h6v6H9z" />
      </svg>
    ),
  },
  {
    id: 6,
    category: "cloud",
    catLabel: "Cloud",
    title: "Infra Monitoring System",
    stack: ["Lambda", "CloudWatch", "SNS"],
    footer: "Serverless alerting",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

const tabs = [
  { key: "all", label: "All" },
  { key: "web", label: "Web Development" },
  { key: "cloud", label: "Cloud" },
];

/* ─── single project card ─── */
function ProjectCard({ project }) {
  const cardRef = useRef(null);

  /* 3-D tilt, eased by GSAP */
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, { rotateX: y * -10, rotateY: x * 10, scale: 1.02, transformPerspective: 1200, duration: 0.3, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.5, ease: "power3.out" });
  };

  return (
    <Card
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group gap-0 py-0 cursor-pointer rounded-[18px] ring-0 border border-[#e6e4dc] text-base will-change-transform
                 transition-[border-color,box-shadow] duration-300 ease-out
                 hover:border-[#F0C020] hover:shadow-[0_0_0_1px_#F0C020]"
    >
      {/* Thumbnail */}
      <div className="h-40 bg-[#f5f5f3] border-b border-[#e6e4dc] flex items-center justify-center">
        <div className="w-14 h-14 rounded-[14px] bg-[#0d0d0d] flex items-center justify-center [&_svg]:stroke-[#F0C020]">
          {project.icon}
        </div>
      </div>

      {/* Body */}
      <CardContent className="p-6">
        <span className="block mb-2 text-[11px] uppercase tracking-[0.1em] text-[#6f6f6f] font-mono">{project.catLabel}</span>

        <h3 className="text-[20px] leading-[1.25] font-extrabold text-[#0d0d0d] mb-3.5" style={{ fontFamily: "'Syne', sans-serif" }}>
          {project.title}
        </h3>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-[18px]">
          {project.stack.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="h-auto text-[11px] font-normal font-mono border-[#e6e4dc] px-2.5 py-[5px] rounded-[6px] text-[#0d0d0d] bg-[#f5f5f3]"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-3.5 border-t border-[#e6e4dc]">
          <span className="text-[13px] text-[#6f6f6f]">{project.footer}</span>
          <div
            className="w-[34px] h-[34px] rounded-full bg-[#0d0d0d] flex items-center justify-center
                        text-[#F0C020] transition-all duration-[250ms] ease-out
                        group-hover:bg-[#F0C020] group-hover:text-[#0d0d0d] group-hover:rotate-45"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ─── main section ─── */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const gridRef = useRef(null);
  const flipState = useRef(null);
  const countRefs = useRef({});

  const counts = {
    all: projectsData.length,
    web: projectsData.filter((p) => p.category === "web").length,
    cloud: projectsData.filter((p) => p.category === "cloud").length,
  };

  const isVisible = (p) => activeFilter === "all" || p.category === activeFilter;

  /* Every card stays mounted; filtering toggles display so Flip can animate both ways. */
  const handleFilter = (key) => {
    if (!key || key === activeFilter) return; // ToggleGroup sends "" when the active item is clicked again
    flipState.current = Flip.getState(gridRef.current.querySelectorAll("[data-project]"));
    setActiveFilter(key);

    const count = countRefs.current[key];
    if (count && !prefersReducedMotion()) {
      gsap
        .timeline()
        .to(count, { y: -6, scale: 0.7, opacity: 0, duration: 0.16, ease: "power1.in" })
        .set(count, { y: 6 })
        .to(count, { y: 0, scale: 1, opacity: 1, duration: 0.19, ease: "power1.out" });
    }
  };

  // First appearance: cards rise in as they scroll into view.
  useGSAP(() => revealOnScroll(gridRef.current.querySelectorAll("[data-reveal]"), { y: 20, duration: 0.45 }), { scope: gridRef });

  // After a filter change: Flip the grid from the captured layout to the new one.
  useGSAP(
    () => {
      const state = flipState.current;
      flipState.current = null;
      if (!state || prefersReducedMotion()) return;
      Flip.from(state, {
        duration: 0.45,
        ease: "power2.out",
        absolute: true,
        scale: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 20, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power2.out" }),
        onLeave: (els) => gsap.to(els, { opacity: 0, y: -10, scale: 0.97, duration: 0.3, ease: "power2.in" }),
      });
    },
    { dependencies: [activeFilter], scope: gridRef }
  );

  return (
    <section className="bg-white w-full" style={{ fontFamily: "'DM Sans', Arial, sans-serif" }}>
      <div className="max-w-[1280px] mx-auto py-[100px] px-12 max-md:px-10 max-sm:py-[60px] max-sm:px-6">
        {/* ── Header ── */}
        <div className="text-center mb-12">
          <span className="block mb-3 text-[13px] uppercase tracking-[0.15em] text-[#6f6f6f] font-mono">Lab notes</span>

          <h1 className="text-[52px] max-md:text-[38px] leading-[1.05] font-extrabold text-[#0d0d0d] mb-9" style={{ fontFamily: "'Syne', sans-serif" }}>
            My{" "}
            <span className="text-[#F0C020]" style={{ WebkitTextStroke: "1.5px #0d0d0d" }}>
              Projects
            </span>
          </h1>

          {/* Filter pills */}
          <ToggleGroup
            type="single"
            value={activeFilter}
            onValueChange={handleFilter}
            aria-label="Filter projects"
            className="inline-flex gap-2 p-1.5 border border-[#e6e4dc] rounded-full max-sm:flex-wrap max-sm:w-full max-sm:justify-center"
          >
            {tabs.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <ToggleGroupItem
                  key={tab.key}
                  value={tab.key}
                  className="h-auto gap-2 px-[22px] py-[11px] rounded-[40px] text-[14px] font-medium text-[#0d0d0d] font-heading
                             transition-all duration-300 ease-out active:scale-[0.96]
                             hover:bg-[#f5f5f3] hover:text-[#0d0d0d]
                             data-[state=on]:bg-[#F0C020] data-[state=on]:hover:bg-[#F0C020]"
                >
                  {tab.label}
                  <span
                    ref={(el) => {
                      countRefs.current[tab.key] = el;
                    }}
                    className={`inline-block text-[11px] rounded-[20px] px-2 py-[2px] min-w-[22px] text-center transition-colors duration-300 font-mono
                                ${isActive ? "bg-[#0d0d0d] text-[#F0C020]" : "bg-[#f5f5f3] text-[#0d0d0d]"}`}
                  >
                    {counts[tab.key]}
                  </span>
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>
        </div>

        {/* ── Grid ── */}
        <div ref={gridRef} className="relative grid grid-cols-3 gap-7 max-[900px]:grid-cols-2 max-sm:grid-cols-1">
          {projectsData.map((p) => (
            <div key={p.id} data-project style={isVisible(p) ? undefined : { display: "none" }}>
              <div data-reveal>
                <ProjectCard project={p} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
