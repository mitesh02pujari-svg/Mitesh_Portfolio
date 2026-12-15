import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { BRAND_ASSETS, PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface OfficeEntranceProps {
  onExploreProjects: () => void;
  onContact: () => void;
}

const KINETIC_WORDS = ['Build', 'Explore', 'Engineer', 'Create', 'Innovate'];

export default function OfficeEntrance({
  onExploreProjects,
  onContact,
}: OfficeEntranceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const interiorRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const kineticTrackRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [doorsCleared, setDoorsCleared] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        if (
          !sectionRef.current ||
          !stageRef.current ||
          !leftDoorRef.current ||
          !rightDoorRef.current ||
          !emblemRef.current ||
          !interiorRef.current
        ) {
          return;
        }

        gsap.set(interiorRef.current, {
          scale: 0.9,
          opacity: 0.25,
          clipPath: 'inset(8% 16% 8% 16% round 16px)',
        });
        gsap.set([headlineRef.current, metaRef.current, ctaRef.current], {
          y: 34,
          opacity: 0,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top top',
            end: '+=120%',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            onUpdate: (self) => {
              setDoorsCleared(self.progress > 0.42);
            },
          },
        });

        tl.to(
          emblemRef.current,
          {
            scale: 1.15,
            opacity: 0,
            y: -28,
            duration: 0.28,
            ease: 'power2.inOut',
          },
          0
        )
          .to(
            leftDoorRef.current,
            {
              xPercent: -104,
              duration: 0.56,
              ease: 'power3.inOut',
            },
            0.12
          )
          .to(
            rightDoorRef.current,
            {
              xPercent: 104,
              duration: 0.56,
              ease: 'power3.inOut',
            },
            0.12
          )
          .to(
            interiorRef.current,
            {
              scale: 1,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              duration: 0.62,
              ease: 'power2.out',
            },
            0.16
          )
          .to(
            headlineRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.28,
              ease: 'power3.out',
            },
            0.46
          )
          .to(
            metaRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.28,
              ease: 'power3.out',
            },
            0.56
          )
          .to(
            ctaRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.25,
              ease: 'power3.out',
            },
            0.66
          );

        if (kineticTrackRef.current) {
          tl.fromTo(
            kineticTrackRef.current,
            { xPercent: 10 },
            { xPercent: -10, duration: 1, ease: 'none' },
            0
          );
        }
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  const handleEnterStudioClick = () => {
    if (!stageRef.current) return;
    const targetY = stageRef.current.offsetTop + window.innerHeight * 1.16;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Entering the studio"
      className="relative bg-[#F8F8F6]"
    >
      <div
        ref={stageRef}
        className="relative min-h-screen pt-16 flex flex-col justify-between overflow-hidden"
      >
        {/* Sunlit Porcelain Studio Interior */}
        <div
          ref={interiorRef}
          className="relative z-10 flex-1 flex flex-col justify-between max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-10 lg:py-14"
        >
          {/* Architectural Perspective Frame SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1280 720"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
          >
            <line x1="0" y1="0" x2="220" y2="110" stroke="rgba(19,111,82,0.12)" strokeWidth="1" />
            <line x1="1280" y1="0" x2="1060" y2="110" stroke="rgba(19,111,82,0.12)" strokeWidth="1" />
            <rect
              x="220"
              y="110"
              width="840"
              height="500"
              fill="none"
              stroke="rgba(200,146,58,0.18)"
              strokeWidth="1"
            />
            <line x1="0" y1="720" x2="220" y2="610" stroke="rgba(19,111,82,0.12)" strokeWidth="1" />
            <line x1="1280" y1="720" x2="1060" y2="610" stroke="rgba(19,111,82,0.12)" strokeWidth="1" />
          </svg>

          {/* Mobile / Reduced-motion Architectural Entrance Frieze */}
          <div className="lg:hidden mb-8 bg-[#0B0E11] text-[#F8F8F6] rounded-xl p-6 flex items-center gap-4 border border-white/10">
            <div className="h-14 w-14 rounded-lg overflow-hidden bg-[#06080A] border border-[#C8923A]/40 shrink-0">
              <img
                src={BRAND_ASSETS.mpLogo}
                alt="Mitesh Pujari MP studio mark"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="font-mono text-xs text-[#C8923A]">
                01 / Studio Entrance
              </p>
              <p className="font-display text-lg font-semibold text-[#F8F8F6]">
                Engineering &amp; Software Workspace
              </p>
            </div>
          </div>

          {/* Studio Coordinates Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b hairline-rule pb-4 text-xs font-mono text-[#475159]">
            <span className="text-[#136F52] font-medium">
              01 / Entrance — Digital Engineering Workspace
            </span>
            <span>
              {PERSONAL_INFO.collegeShort} · {PERSONAL_INFO.academicStatus}
            </span>
          </div>

          {/* Hero Split */}
          <div className="relative z-10 my-auto py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-[#136F52] mb-4">
                {PERSONAL_INFO.headlineRole} · {PERSONAL_INFO.college}
              </p>

              <h1
                ref={headlineRef}
                className="font-display font-bold tracking-tight text-[#0D1114] leading-[1.02]"
                style={{ fontSize: 'clamp(2.75rem, 5.6vw, 5rem)' }}
              >
                {PERSONAL_INFO.name}
              </h1>

              <div ref={metaRef} className="mt-6 max-w-2xl space-y-4">
                <p className="text-base sm:text-lg text-[#0D1114] leading-relaxed font-medium">
                  {PERSONAL_INFO.introLead}
                </p>
                <p className="text-sm sm:text-base text-[#475159] leading-relaxed">
                  {PERSONAL_INFO.introParagraphs[0]}
                </p>
              </div>

              <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreProjects}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#136F52] hover:bg-[#0E563F] rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onContact}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#0D1114] bg-white border border-[#0D1114]/20 hover:border-[#136F52] hover:text-[#136F52] rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  Contact Me
                </button>
              </div>
            </div>

            {/* Right Architectural Identity Index */}
            <div className="lg:col-span-4 bg-[#EFEFE9] border hairline-rule rounded-xl p-6 space-y-5">
              <div>
                <p className="font-mono text-xs text-[#136F52] mb-2">
                  Engineering Identity
                </p>
                <ul className="space-y-1.5 text-sm text-[#0D1114]">
                  {PERSONAL_INFO.identities.map((item) => (
                    <li key={item} className="leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t hairline-rule pt-4">
                <p className="font-mono text-xs text-[#C8923A] mb-1">
                  Degree Program
                </p>
                <p className="text-sm font-semibold text-[#0D1114]">
                  {PERSONAL_INFO.degree}
                </p>
                <p className="text-xs text-[#475159] mt-0.5">
                  {PERSONAL_INFO.academicStatus}
                </p>
              </div>
            </div>
          </div>

          {/* Kinetic Architectural Word Ribbon */}
          <div className="relative z-10 border-t hairline-rule pt-5 overflow-hidden">
            <div
              ref={kineticTrackRef}
              className="flex items-center justify-between gap-6 font-display text-lg sm:text-2xl font-semibold tracking-tight text-[#0D1114]/75"
            >
              {KINETIC_WORDS.map((word, idx) => (
                <span key={word} className="flex items-center gap-6 shrink-0">
                  <span className={idx === 2 ? 'text-[#136F52]' : ''}>
                    {word}.
                  </span>
                  {idx < KINETIC_WORDS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-[#C8923A] text-sm font-mono"
                    >
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Obsidian & Brass Architectural Double Doors Overlay */}
        <div
          className={`hidden lg:flex motion-reduce:hidden absolute inset-0 top-16 z-20 ${
            doorsCleared ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          {/* Left Door */}
          <div
            ref={leftDoorRef}
            className="relative w-1/2 h-full bg-[#0B0E11] border-r border-[#C8923A]/55 overflow-hidden flex items-center justify-end pr-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(19,111,82,0.22) 0px, rgba(19,111,82,0.22) 1px, transparent 1px, transparent 52px)',
              }}
            />
            <div
              aria-hidden="true"
              className="relative z-10 w-1.5 h-36 rounded-full bg-[#C8923A]"
            />
          </div>

          {/* Right Door */}
          <div
            ref={rightDoorRef}
            className="relative w-1/2 h-full bg-[#0B0E11] border-l border-[#C8923A]/55 overflow-hidden flex items-center justify-start pl-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(19,111,82,0.22) 0px, rgba(19,111,82,0.22) 1px, transparent 1px, transparent 52px)',
              }}
            />
            <div
              aria-hidden="true"
              className="relative z-10 w-1.5 h-36 rounded-full bg-[#C8923A]"
            />
          </div>

          {/* Centered MP Logo Architectural Monolith */}
          <div
            ref={emblemRef}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6"
          >
            <div className="bg-[#0B0E11] border border-[#C8923A]/40 rounded-2xl px-10 py-9 max-w-md w-full flex flex-col items-center shadow-2xl">
              <div className="w-44 h-30 rounded-xl overflow-hidden bg-[#06080A] border border-white/12 mb-6 flex items-center justify-center">
                <img
                  src={BRAND_ASSETS.mpLogo}
                  alt="Mitesh Pujari official MP logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="font-mono text-xs text-[#C8923A] tracking-wide">
                01 / Studio Entrance
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#F8F8F6] mt-2 tracking-tight">
                {PERSONAL_INFO.name}
              </h2>
              <p className="text-sm text-[#F8F8F6]/70 mt-1.5">
                Electronics &amp; Computer Engineering Studio
              </p>

              <div className="mt-7 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleEnterStudioClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#136F52] hover:bg-[#0E563F] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Enter Studio</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-[11px] text-[#F8F8F6]/50">
                  Scroll to open doors
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
