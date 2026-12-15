import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutWorkspace() {
  const sectionRef = useRef<HTMLElement>(null);
  const deskLayerRef = useRef<HTMLDivElement>(null);
  const monitorContentRef = useRef<HTMLDivElement>(null);
  const bridgePathRef = useRef<SVGPathElement>(null);
  const interestItemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!sectionRef.current) return;

      if (deskLayerRef.current) {
        gsap.fromTo(
          deskLayerRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: deskLayerRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (monitorContentRef.current) {
        gsap.fromTo(
          monitorContentRef.current.children,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: monitorContentRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (bridgePathRef.current) {
        const length = bridgePathRef.current.getTotalLength();
        gsap.set(bridgePathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(bridgePathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: bridgePathRef.current,
            start: 'top 85%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        });
      }

      if (interestItemsRef.current) {
        gsap.fromTo(
          interestItemsRef.current.children,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: interestItemsRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-[#EFEFE9] border-t hairline-rule py-24 lg:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b hairline-rule">
          <div>
            <p className="font-mono text-xs text-[#136F52] mb-3">
              02 / About Workspace
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1114]"
            >
              Inside the engineering workstation
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#475159] leading-relaxed">
            {PERSONAL_INFO.degree} at {PERSONAL_INFO.college} —{' '}
            {PERSONAL_INFO.academicStatus}.
          </p>
        </div>

        {/* Layered Workstation Composition */}
        <div
          ref={deskLayerRef}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left: Workstation Dossier */}
          <div className="lg:col-span-7 bg-white border hairline-rule rounded-2xl p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-5 mb-7 border-b hairline-rule text-xs font-mono text-[#475159]">
                <span className="text-[#136F52]">Workstation Display — Profile Dossier</span>
                <span>NMIET · ECE</span>
              </div>

              <div ref={monitorContentRef} className="space-y-5">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D1114]">
                  Solving real-world problems where software systems meet electronics.
                </h3>

                {PERSONAL_INFO.introParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-[#475159] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t hairline-rule grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="font-mono text-xs text-[#C8923A] mb-1">
                  Institution
                </p>
                <p className="font-semibold text-[#0D1114]">
                  {PERSONAL_INFO.college}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#C8923A] mb-1">
                  Current Standing
                </p>
                <p className="font-semibold text-[#0D1114]">
                  {PERSONAL_INFO.academicStatus}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Engineering Schematic & Hardware/Software Bridge */}
          <div className="lg:col-span-5 bg-[#0B0E11] text-[#F8F8F6] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between architectural-blueprint-dark">
            <div className="flex items-center justify-between text-xs font-mono text-[#F8F8F6]/65 mb-4">
              <span className="text-[#C8923A]">Engineering Mindset Schematic</span>
              <span>SW ⇄ HW</span>
            </div>

            <svg
              viewBox="0 0 420 230"
              className="w-full h-auto my-2"
              role="img"
              aria-label="Technical schematic connecting software architecture, logical algorithms, and electronics hardware"
            >
              <line
                x1="16"
                y1="202"
                x2="404"
                y2="202"
                stroke="#F8F8F6"
                strokeOpacity="0.18"
                strokeWidth="1.5"
              />

              {/* Software Block */}
              <rect
                x="20"
                y="24"
                width="152"
                height="74"
                rx="6"
                fill="#12181E"
                stroke="#136F52"
                strokeWidth="1.5"
              />
              <text x="34" y="48" fill="#4ADEB2" fontSize="10" fontFamily="JetBrains Mono, monospace">
                SOFTWARE LAYER
              </text>
              <text x="34" y="68" fill="#F8F8F6" fontSize="12.5" fontFamily="Outfit, sans-serif" fontWeight="600">
                Full-Stack &amp; AI Tools
              </text>
              <text x="34" y="85" fill="#9BA6AF" fontSize="10" fontFamily="Manrope, sans-serif">
                APIs · Web Apps · Logic
              </text>

              {/* Hardware Block */}
              <rect
                x="248"
                y="112"
                width="152"
                height="74"
                rx="6"
                fill="#12181E"
                stroke="#C8923A"
                strokeWidth="1.5"
              />
              <text x="262" y="136" fill="#C8923A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                HARDWARE LAYER
              </text>
              <text x="262" y="156" fill="#F8F8F6" fontSize="12.5" fontFamily="Outfit, sans-serif" fontWeight="600">
                Silicon &amp; Electronics
              </text>
              <text x="262" y="173" fill="#9BA6AF" fontSize="10" fontFamily="Manrope, sans-serif">
                Circuits · Embedded Study
              </text>

              {/* Animated Signal Bus */}
              <path
                ref={bridgePathRef}
                d="M 172 61 L 210 61 L 210 149 L 248 149"
                fill="none"
                stroke="#C8923A"
                strokeWidth="2.5"
                strokeLinecap="square"
              />

              <circle cx="172" cy="61" r="4" fill="#4ADEB2" />
              <circle cx="210" cy="105" r="5" fill="#C8923A" />
              <circle cx="248" cy="149" r="4" fill="#C8923A" />

              <rect
                x="124"
                y="124"
                width="98"
                height="38"
                rx="4"
                fill="#161D24"
                stroke="rgba(248,248,246,0.18)"
                strokeWidth="1"
              />
              <text x="135" y="141" fill="#F8F8F6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                SYSTEMS
              </text>
              <text x="135" y="154" fill="#9BA6AF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                THINKING
              </text>

              {/* Notebook Card */}
              <rect
                x="268"
                y="24"
                width="116"
                height="64"
                rx="4"
                fill="#161D24"
                stroke="rgba(248,248,246,0.15)"
              />
              <line x1="282" y1="42" x2="368" y2="42" stroke="#F8F8F6" strokeOpacity="0.22" />
              <line x1="282" y1="54" x2="354" y2="54" stroke="#F8F8F6" strokeOpacity="0.22" />
              <line x1="282" y1="66" x2="340" y2="66" stroke="#136F52" strokeWidth="1.5" />
              <text x="282" y="80" fill="#9BA6AF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                LAB NOTES · ECE
              </text>
            </svg>

            <div className="mt-4 pt-5 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed">
              <div>
                <p className="font-semibold text-[#4ADEB2] mb-1">
                  Software Practice
                </p>
                <p className="text-[#F8F8F6]/70">
                  Building full-stack web apps, automation utilities, and campus
                  software grounded in clear logic.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#C8923A] mb-1">
                  Hardware Curiosity
                </p>
                <p className="text-[#F8F8F6]/70">
                  Exploring semiconductors, circuits, and how physical
                  electronics shape software execution.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 10 Core Interests Architectural Index */}
        <div className="mt-14 pt-10 border-t hairline-rule">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#0D1114]">
              Core Engineering &amp; Learning Interests
            </h3>
            <span className="font-mono text-xs text-[#475159] tabular-nums">
              10 Areas of Focus
            </span>
          </div>

          <div
            ref={interestItemsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          >
            {PERSONAL_INFO.interests.map((interest, idx) => (
              <div
                key={interest}
                className="bg-white border hairline-rule hover:border-[#136F52] rounded-xl p-4 transition-colors flex flex-col justify-between gap-2"
              >
                <span className="font-mono text-xs tabular-nums text-[#C8923A]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-[#0D1114] leading-snug">
                  {interest}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
