import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const DELIVERY_STAGES = [
  {
    step: '01',
    title: 'Interface Architecture',
    detail:
      'Structured responsive UI components, clean state modeling, and accessible user workflows.',
  },
  {
    step: '02',
    title: 'API & Application Logic',
    detail:
      'REST endpoint design, input validation, and reliable client-server data contracts.',
  },
  {
    step: '03',
    title: 'Data Persistence & Security',
    detail:
      'Relational schema design, authentication flows, and disciplined access control.',
  },
  {
    step: '04',
    title: 'Iteration & Collaboration',
    detail:
      'Git version control, issue debugging, and incremental delivery with engineering feedback.',
  },
];

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const pipelineSvgRef = useRef<SVGSVGElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (lineRef.current && sectionRef.current) {
        const len = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'center 42%',
            scrub: 0.65,
          },
        });
      }

      if (pipelineSvgRef.current) {
        const paths = pipelineSvgRef.current.querySelectorAll<SVGPathElement>(
          '.exp-pipeline-path'
        );
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: pipelineSvgRef.current,
              start: 'top 84%',
              end: 'bottom 48%',
              scrub: 0.65,
            },
          });
        });
      }

      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardRef.current,
              start: 'top 84%',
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

  const primaryExperience = EXPERIENCE_ITEMS[0];

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative bg-[#EFEFE9] border-t hairline-rule py-24 lg:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b hairline-rule">
          <div>
            <p className="font-mono text-xs text-[#136F52] mb-3">
              05 / Professional Journey
            </p>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1114]"
            >
              Industry experience wall
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#475159] leading-relaxed">
            Bridging academic engineering fundamentals with real-world
            full-stack application development at Thiranex.
          </p>
        </div>

        {/* Architectural Experience Wall */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Animated Vertical Beam */}
          <div
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-1 justify-center"
          >
            <svg
              viewBox="0 0 36 520"
              className="w-9 h-full min-h-[380px]"
              preserveAspectRatio="none"
            >
              <line
                x1="18"
                y1="14"
                x2="18"
                y2="506"
                stroke="rgba(13,17,20,0.12)"
                strokeWidth="1.5"
              />
              <line
                ref={lineRef}
                x1="18"
                y1="14"
                x2="18"
                y2="506"
                stroke="#136F52"
                strokeWidth="2.5"
              />
              <circle
                cx="18"
                cy="34"
                r="7"
                fill="#EFEFE9"
                stroke="#C8923A"
                strokeWidth="2.5"
              />
              <circle cx="18" cy="34" r="2.5" fill="#C8923A" />
              <circle cx="18" cy="492" r="4.5" fill="#136F52" />
            </svg>
          </div>

          {/* Main Experience Folio */}
          <div className="lg:col-span-11">
            <article
              ref={cardRef}
              className="bg-white border hairline-rule rounded-2xl overflow-hidden"
            >
              {/* Obsidian Studio Header */}
              <div className="bg-[#0B0E11] text-[#F8F8F6] px-7 sm:px-10 py-8 architectural-blueprint-dark flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="font-mono text-xs text-[#C8923A] mb-2">
                    Industry Internship · Active Portfolio Entry
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8F8F6]">
                    {primaryExperience.company}
                  </h3>
                  <p className="text-base sm:text-lg font-medium text-[#4ADEB2] mt-1.5">
                    {primaryExperience.position}
                  </p>
                </div>

                <div className="md:text-right border-t md:border-t-0 border-white/12 pt-4 md:pt-0">
                  <p className="font-mono text-xs text-[#F8F8F6]/85">
                    {primaryExperience.period}
                  </p>
                  {primaryExperience.isPeriodEditable && (
                    <p className="font-mono text-[11px] text-[#C8923A] mt-1">
                      Editable in src/data/portfolioData.ts
                    </p>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="p-7 sm:p-10 space-y-9">
                <p className="text-base sm:text-lg text-[#0D1114] leading-relaxed max-w-3xl">
                  {primaryExperience.summary}
                </p>

                {/* Interactive Full-Stack Engineering Workflow Diagram */}
                <div className="bg-[#F8F8F6] border hairline-rule rounded-xl p-5 sm:p-7 architectural-blueprint-bg">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b hairline-rule">
                    <span className="font-mono text-xs text-[#136F52]">
                      Full-Stack Engineering Workflow Diagram
                    </span>
                    <span className="font-mono text-xs text-[#475159]">
                      Select any stage to inspect
                    </span>
                  </div>

                  <svg
                    ref={pipelineSvgRef}
                    viewBox="0 0 880 124"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Full-stack engineering delivery workflow across Interface Architecture, API Logic, Data Persistence, and Iteration"
                  >
                    <path
                      className="exp-pipeline-path"
                      d="M 188 62 L 240 62"
                      fill="none"
                      stroke="#C8923A"
                      strokeWidth="2.5"
                    />
                    <path
                      className="exp-pipeline-path"
                      d="M 412 62 L 464 62"
                      fill="none"
                      stroke="#136F52"
                      strokeWidth="2.5"
                    />
                    <path
                      className="exp-pipeline-path"
                      d="M 636 62 L 688 62"
                      fill="none"
                      stroke="#C8923A"
                      strokeWidth="2.5"
                    />

                    {DELIVERY_STAGES.map((stage, i) => {
                      const x = 16 + i * 224;
                      const isSelected = activeStageIdx === i;
                      return (
                        <g
                          key={stage.step}
                          onClick={() => setActiveStageIdx(i)}
                          className="cursor-pointer"
                        >
                          <rect
                            x={x}
                            y="22"
                            width="172"
                            height="80"
                            rx="8"
                            fill={isSelected ? '#0B0E11' : '#FFFFFF'}
                            stroke={isSelected ? '#136F52' : 'rgba(13,17,20,0.18)'}
                            strokeWidth={isSelected ? '2' : '1.2'}
                          />
                          <text
                            x={x + 16}
                            y="48"
                            fill={isSelected ? '#C8923A' : '#136F52'}
                            fontSize="11"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            STAGE {stage.step}
                          </text>
                          <text
                            x={x + 16}
                            y="74"
                            fill={isSelected ? '#F8F8F6' : '#0D1114'}
                            fontSize="13"
                            fontFamily="Outfit, sans-serif"
                            fontWeight="600"
                          >
                            {stage.title.split(' ')[0]}
                          </text>
                          <text
                            x={x + 16}
                            y="90"
                            fill={isSelected ? '#CBD4DC' : '#475159'}
                            fontSize="11"
                            fontFamily="Manrope, sans-serif"
                          >
                            {stage.title.split(' ').slice(1).join(' ')}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  <div className="mt-5 pt-4 border-t hairline-rule flex flex-wrap gap-1.5">
                    {DELIVERY_STAGES.map((stage, i) => (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => setActiveStageIdx(i)}
                        className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          activeStageIdx === i
                            ? 'bg-[#0B0E11] text-[#F8F8F6] font-medium'
                            : 'bg-white text-[#475159] border hairline-rule hover:text-[#0D1114]'
                        }`}
                      >
                        {stage.step} · {stage.title}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-[#0D1114] leading-relaxed">
                    <span className="font-mono text-xs text-[#136F52] mr-2">
                      {DELIVERY_STAGES[activeStageIdx].step}:
                    </span>
                    {DELIVERY_STAGES[activeStageIdx].detail}
                  </p>
                </div>

                {/* Scope & Practice Areas */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t hairline-rule">
                  <div className="md:col-span-8">
                    <h4 className="font-mono text-xs text-[#0D1114] mb-3.5">
                      Scope &amp; Practical Learning Record
                    </h4>
                    <ul className="space-y-3 text-sm text-[#0D1114]">
                      {primaryExperience.responsibilities.map((entry) => (
                        <li
                          key={entry}
                          className="flex items-start gap-3 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#136F52] mt-0.5 shrink-0"
                          >
                            —
                          </span>
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                    {primaryExperience.responsibilitiesNote && (
                      <p className="mt-4 text-xs text-[#475159]">
                        {primaryExperience.responsibilitiesNote}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-4 md:border-l hairline-rule md:pl-7">
                    <h4 className="font-mono text-xs text-[#0D1114] mb-3.5">
                      Practice Areas
                    </h4>
                    <p className="text-sm font-medium text-[#0D1114] leading-relaxed">
                      {primaryExperience.technologies.join(' · ')}
                    </p>
                    {primaryExperience.technologiesNote && (
                      <p className="mt-3.5 text-xs text-[#475159] leading-relaxed">
                        {primaryExperience.technologiesNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
