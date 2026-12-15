import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  DEVELOPING_ENGINEERING_INTERESTS,
  SOFTWARE_SKILL_GROUPS,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

type LabFocus = 'both' | 'software' | 'electronics';

export default function EngineeringLab() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const circuitSvgRef = useRef<SVGSVGElement>(null);
  const [focusMode, setFocusMode] = useState<LabFocus>('both');

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        if (!sectionRef.current || !leftPanelRef.current || !rightPanelRef.current) {
          return;
        }

        gsap.fromTo(
          leftPanelRef.current,
          { x: -56, opacity: 0.35 },
          {
            x: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 84%',
              end: 'top 30%',
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          rightPanelRef.current,
          { x: 56, opacity: 0.35 },
          {
            x: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 84%',
              end: 'top 30%',
              scrub: 0.65,
            },
          }
        );
      }
    );

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!circuitSvgRef.current) return;
      const traces = circuitSvgRef.current.querySelectorAll<SVGPathElement>(
        '.circuit-trace'
      );
      traces.forEach((trace) => {
        const len = trace.getTotalLength();
        gsap.set(trace, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(trace, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center 42%',
            scrub: 0.65,
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="lab-heading"
      className="relative bg-[#0B0E11] text-[#F8F8F6] border-t border-white/10 py-24 lg:py-32 overflow-hidden architectural-blueprint-dark"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Lab Domain Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/12">
          <div>
            <p className="font-mono text-xs text-[#C8923A] mb-3">
              03 / Engineering Lab
            </p>
            <h2
              id="lab-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8F8F6]"
            >
              Software craft &amp; electronics study
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Highlight engineering lab domain"
            className="inline-flex items-center gap-1 p-1 bg-[#141A20] border border-white/10 rounded-lg self-start lg:self-auto"
          >
            {(
              [
                { id: 'both', label: 'Dual View' },
                { id: 'software', label: 'Software Stack' },
                { id: 'electronics', label: 'Electronics' },
              ] as { id: LabFocus; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={focusMode === opt.id}
                onClick={() => setFocusMode(opt.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  focusMode === opt.id
                    ? 'bg-[#136F52] text-white'
                    : 'text-[#F8F8F6]/70 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Converging Dual-Domain Panels with Central PCB Trace Spine */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-stretch">
          {/* LEFT: Software Engineering Stack */}
          <div
            ref={leftPanelRef}
            className={`lg:col-span-6 bg-[#F8F8F6] text-[#0D1114] border border-white/10 rounded-2xl lg:rounded-r-none p-7 sm:p-10 flex flex-col justify-between transition-opacity duration-300 ${
              focusMode === 'electronics' ? 'opacity-45' : 'opacity-100'
            }`}
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b hairline-rule">
                <div>
                  <p className="font-mono text-xs text-[#136F52]">
                    Domain A · Project Experience
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0D1114] mt-1">
                    Software Engineering Stack
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#475159] tabular-nums">
                  05 Categories
                </span>
              </div>

              <div className="mt-6 divide-y divide-[#0D1114]/10">
                {SOFTWARE_SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <h4 className="sm:col-span-4 font-sans text-xs font-semibold text-[#475159]">
                      {group.category}
                    </h4>
                    <p className="sm:col-span-8 text-sm sm:text-base font-medium text-[#0D1114] leading-relaxed">
                      {group.items.map((skill, idx) => (
                        <span key={skill}>
                          {skill}
                          {idx < group.items.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="mx-2 text-[#136F52]/55"
                            >
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 pt-5 border-t hairline-rule text-xs text-[#475159] leading-relaxed">
              Verified technologies used across personal, hackathon, and
              academic builds—grouped transparently without artificial ratings.
            </p>
          </div>

          {/* CENTER: Animated SVG PCB Trace Spine */}
          <div
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-1 bg-[#0E1318] border-y border-white/10 items-center justify-center relative overflow-hidden"
          >
            <svg
              ref={circuitSvgRef}
              viewBox="0 0 80 540"
              className="w-full h-full max-h-[540px]"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                className="circuit-trace"
                d="M 40 24 L 40 516"
                fill="none"
                stroke="#136F52"
                strokeWidth="2.2"
              />
              <path
                className="circuit-trace"
                d="M 0 108 L 24 108 L 40 124 L 56 124 L 80 124"
                fill="none"
                stroke="#C8923A"
                strokeWidth="1.8"
              />
              <path
                className="circuit-trace"
                d="M 0 218 L 20 218 L 40 238 L 60 238 L 80 238"
                fill="none"
                stroke="#F8F8F6"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path
                className="circuit-trace"
                d="M 0 330 L 24 330 L 40 314 L 56 314 L 80 314"
                fill="none"
                stroke="#C8923A"
                strokeWidth="1.8"
              />
              <path
                className="circuit-trace"
                d="M 0 436 L 20 436 L 40 456 L 80 456"
                fill="none"
                stroke="#4ADEB2"
                strokeWidth="1.8"
              />

              <circle cx="40" cy="24" r="4" fill="#C8923A" />
              <circle cx="40" cy="124" r="5" fill="#0E1318" stroke="#C8923A" strokeWidth="2" />
              <circle cx="40" cy="238" r="4" fill="#F8F8F6" />
              <circle cx="40" cy="314" r="5" fill="#0E1318" stroke="#C8923A" strokeWidth="2" />
              <circle cx="40" cy="456" r="4" fill="#4ADEB2" />
              <circle cx="40" cy="516" r="4" fill="#C8923A" />
            </svg>
          </div>

          {/* RIGHT: Electronics & Developing Interests */}
          <div
            ref={rightPanelRef}
            className={`lg:col-span-5 bg-[#12181E] text-[#F8F8F6] border border-white/12 lg:border-l-0 rounded-2xl lg:rounded-l-none p-7 sm:p-10 flex flex-col justify-between transition-opacity duration-300 ${
              focusMode === 'software' ? 'opacity-45' : 'opacity-100'
            }`}
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-white/12">
                <div>
                  <p className="font-mono text-xs text-[#C8923A]">
                    Domain B · Developing Interests
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F8F8F6] mt-1 tracking-wide">
                    Electronics &amp; Silicon Study
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#F8F8F6]/55 tabular-nums">
                  ECE Path
                </span>
              </div>

              <div className="mt-6 divide-y divide-white/10">
                {DEVELOPING_ENGINEERING_INTERESTS.map((item, idx) => (
                  <div key={item.title} className="py-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#C8923A] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h4 className="font-display text-base font-semibold text-[#F8F8F6] tracking-wide">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#F8F8F6]/70 leading-relaxed mt-1">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 pt-5 border-t border-white/12 text-xs text-[#F8F8F6]/60 leading-relaxed">
              Developing academic and technical focus areas in Electronics and
              Computer Engineering—presented honestly as active learning paths.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
