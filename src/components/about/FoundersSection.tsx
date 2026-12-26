"use client";

import { useEffect, useRef, useState } from "react";

interface Founder {
  id: string;
  index: string;
  name: string;
  role: string;
  focus: string;
  image: string;
  width: number;
  height: number;
  objectPosition: string;
}

const FOUNDERS: Founder[] = [
  {
    id: "founder-1",
    index: "01",
    // TODO: Replace with founder's full name
    name: "CO-FOUNDER",
    role: "Managing Director & Principal",
    focus: "Bespoke Furniture & Architectural Fit-Out",
    image: "/founders/founder-1.png",
    width: 896,
    height: 1152,
    objectPosition: "object-[50%_15%]",
  },
  {
    id: "founder-2",
    index: "02",
    // TODO: Replace with founder's full name
    name: "CO-FOUNDER",
    role: "Executive Director & Head of Execution",
    focus: "Turnkey Delivery & General Maintenance",
    image: "/founders/founder-2.png",
    width: 1086,
    height: 1448,
    objectPosition: "object-[50%_68%]",
  },
];

export default function FoundersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollParallax, setScrollParallax] = useState(0);

  // Trigger staggered entrance animation when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Subtle scroll-linked parallax as user scrolls through the section
  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(
        0,
        Math.min(1, (vh - rect.top) / (vh + rect.height))
      );
      setScrollParallax(progress);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="founders"
      ref={sectionRef}
      aria-label="Our Founders and Board of Directors"
      className="relative z-20 w-full overflow-hidden bg-gradient-to-b from-[#F8F8F6] via-[#F3F3F1] to-[#E6E6E3] py-20 sm:py-28 lg:py-32 border-b-[10px] border-[#CBCBC7] select-none"
    >
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 md:px-14">
        {/* Upper Header: "+ OUR LEADERSHIP", Heading & Studio Note */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            {/* Eyebrow "+ OUR TEAM" */}
            <div
              className={`flex items-center gap-2.5 text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.14em] text-[#3A3A3A] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible
                  ? "opacity-100 translate-y-0 blur-none"
                  : "opacity-0 translate-y-4 blur-[4px]"
              }`}
            >
              <span className="text-[14px] font-normal leading-none text-[#FF5526]">
                +
              </span>
              <span>OUR LEADERSHIP</span>
            </div>

            <h2
              style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}
              className={`mt-4 sm:mt-5 text-[36px] sm:text-[50px] md:text-[58px] lg:text-[64px] font-normal tracking-[-0.036em] leading-[1.04] text-[#111111] transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible
                  ? "opacity-100 translate-y-0 blur-none"
                  : "opacity-0 translate-y-8 blur-[6px]"
              }`}
            >
              Our Founders
            </h2>
          </div>

          <p
            style={{ transitionDelay: isVisible ? "180ms" : "0ms" }}
            className={`max-w-[400px] text-[14px] sm:text-[15px] leading-[1.6] tracking-[-0.01em] text-[#5A5A56] transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? "opacity-100 translate-y-0 blur-none"
                : "opacity-0 translate-y-6 blur-[4px]"
            }`}
          >
            Leading Safvra Concepts across Abu Dhabi and the UAE with hands-on
            oversight from bespoke furniture design through turnkey handover.
          </p>
        </div>

        {/* 2-Column Editorial Founders Grid */}
        <div className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 max-w-[760px]">
          {FOUNDERS.map((founder, idx) => {
            const staggerMs = 180 + idx * 160;
            const parallaxOffset =
              idx % 2 === 0
                ? (1 - scrollParallax) * 10
                : (1 - scrollParallax) * 18;

            return (
              <article
                key={founder.id}
                style={{
                  transitionDelay: isVisible ? `${staggerMs}ms` : "0ms",
                }}
                className={`group relative flex flex-col w-full max-w-[340px] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible
                    ? "opacity-100 translate-y-0 blur-none"
                    : "opacity-0 translate-y-12 blur-[8px]"
                }`}
              >
                {/* Top Name Header with Architectural Left Bracket */}
                <div className="relative flex items-center justify-between pl-4 sm:pl-5 py-1.5 mb-4">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-[6px] border-l border-t border-b border-[#C9C9C4] rounded-l-[3px] transition-colors duration-500 group-hover:border-[#FF5526]"
                  />

                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-mono text-[#FF5526]">
                        {founder.index}
                      </span>
                      <h3 className="text-[12px] sm:text-[13px] font-mono font-medium uppercase tracking-[0.12em] text-[#181818]">
                        {founder.name}
                      </h3>
                    </div>
                    <p className="text-[12.5px] sm:text-[13.5px] font-normal tracking-[-0.01em] text-[#666662]">
                      {founder.role}
                    </p>
                  </div>
                </div>

                {/* Framed Studio Portrait Card */}
                <div
                  style={{
                    transform: `translate3d(0, ${parallaxOffset}px, 0)`,
                  }}
                  className="relative w-full aspect-[4/5] overflow-hidden rounded-[6px] bg-[#E5E5E1] border border-black/[0.06] shadow-[0_14px_36px_rgba(0,0,0,0.07)] transition-all duration-700 ease-out group-hover:shadow-[0_20px_48px_rgba(0,0,0,0.12)]"
                >
                  <img
                    src={founder.image}
                    alt={`${founder.name} — ${founder.role} at Safvra Concepts`}
                    width={founder.width}
                    height={founder.height}
                    loading="lazy"
                    className={`h-full w-full object-cover ${founder.objectPosition} contrast-[1.03] saturate-[0.94] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-hover:saturate-100`}
                  />

                  {/* Subtle bottom architectural vignette + discipline caption */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 text-white">
                    <span className="text-[11.5px] sm:text-[12.5px] font-normal tracking-[-0.01em] text-white/90">
                      {founder.focus}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#FF5526] shrink-0 transition-transform duration-300 group-hover:scale-125" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
