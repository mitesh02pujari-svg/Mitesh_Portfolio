import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACADEMIC_RECORDS, PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AcademicArchive() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const curvePathRef = useRef<SVGPathElement>(null);
  const ledgerRowsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (curvePathRef.current && sectionRef.current) {
        const len = curvePathRef.current.getTotalLength();
        gsap.set(curvePathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(curvePathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: curvePathRef.current,
            start: 'top 85%',
            end: 'bottom 45%',
            scrub: 0.7,
          },
        });
      }

      ACADEMIC_RECORDS.forEach((record, index) => {
        const el = counterRefs.current[index];
        const bar = barRefs.current[index];

        if (el) {
          const proxy = { value: 0 };
          gsap.to(proxy, {
            value: record.metricValue,
            duration: 1.35,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = proxy.value.toFixed(record.metricDecimals);
            },
          });
        }

        if (bar) {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: record.metricRatio,
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: bar,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }
      });

      if (ledgerRowsRef.current) {
        gsap.fromTo(
          ledgerRowsRef.current.children,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ledgerRowsRef.current,
              start: 'top 82%',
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
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="relative bg-[#0B0E11] text-[#F8F8F6] border-t border-white/10 py-24 lg:py-32 architectural-blueprint-dark"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/12">
          <div>
            <p className="font-mono text-xs text-[#C8923A] mb-3">
              06 / Academic Archive
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8F8F6]"
            >
              Verified academic record
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F8F8F6]/70 leading-relaxed">
            Verified academic achievements across 10th Standard (SSC), 12th
            Standard (HSC), and First Year B.Tech Engineering at NMIET.
          </p>
        </div>

        {/* Institutional Folio + Academic Progression Elevation Curve */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[#12181E] border border-white/12 rounded-2xl p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#C8923A] mb-2">
                Current Degree Enrollment
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8F8F6]">
                {PERSONAL_INFO.college}
              </h3>
              <p className="text-sm sm:text-base text-[#F8F8F6]/80 mt-2.5">
                {PERSONAL_INFO.degree}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-xs text-[#F8F8F6]/55 mb-1">
                  Current Standing
                </p>
                <p className="font-display text-lg font-semibold text-[#F8F8F6]">
                  {PERSONAL_INFO.academicStatus}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#F8F8F6]/55 mb-1">
                  First Year Engineering
                </p>
                <p className="font-display text-lg font-semibold text-[#4ADEB2] tabular-nums">
                  9.61 / 10 CGPA
                </p>
              </div>
            </div>
          </div>

          {/* Scroll-Drawn Academic Progression Elevation SVG */}
          <div className="lg:col-span-5 bg-[#12181E] border border-white/12 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-[#F8F8F6]/65 mb-3">
              <span className="text-[#4ADEB2]">Academic Progression Curve</span>
              <span>10th → 12th → B.Tech</span>
            </div>

            <svg
              viewBox="0 0 420 198"
              className="w-full h-auto my-auto"
              role="img"
              aria-label="Academic progression diagram plotting SSC 10th Standard Board Marks 94%, HSC 12th Standard Board Marks 78%, and First Year Engineering 9.61 CGPA out of 10"
            >
              <line x1="28" y1="36" x2="392" y2="36" stroke="rgba(248,248,246,0.08)" strokeDasharray="3 4" />
              <line x1="28" y1="90" x2="392" y2="90" stroke="rgba(248,248,246,0.08)" strokeDasharray="3 4" />
              <line x1="28" y1="142" x2="392" y2="142" stroke="rgba(248,248,246,0.2)" />

              <path
                ref={curvePathRef}
                d="M 66 54 C 134 54, 148 100, 210 100 C 272 100, 294 42, 354 42"
                fill="none"
                stroke="#4ADEB2"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* SSC — 10th Standard */}
              <line x1="66" y1="54" x2="66" y2="142" stroke="rgba(200,146,58,0.4)" strokeWidth="1" />
              <circle cx="66" cy="54" r="6" fill="#0B0E11" stroke="#C8923A" strokeWidth="2.5" />
              <text x="66" y="34" textAnchor="middle" fill="#F8F8F6" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                94%
              </text>
              <text x="66" y="162" textAnchor="middle" fill="#F8F8F6" fontSize="10" fontFamily="JetBrains Mono, monospace">
                SSC (10th)
              </text>
              <text x="66" y="177" textAnchor="middle" fill="#9BA6AF" fontSize="9" fontFamily="Manrope, sans-serif">
                Board Marks
              </text>

              {/* HSC — 12th Standard */}
              <line x1="210" y1="100" x2="210" y2="142" stroke="rgba(74,222,178,0.4)" strokeWidth="1" />
              <circle cx="210" cy="100" r="6" fill="#0B0E11" stroke="#4ADEB2" strokeWidth="2.5" />
              <text x="210" y="82" textAnchor="middle" fill="#F8F8F6" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                78%
              </text>
              <text x="210" y="162" textAnchor="middle" fill="#F8F8F6" fontSize="10" fontFamily="JetBrains Mono, monospace">
                HSC (12th)
              </text>
              <text x="210" y="177" textAnchor="middle" fill="#9BA6AF" fontSize="9" fontFamily="Manrope, sans-serif">
                Board Marks
              </text>

              {/* First Year B.Tech */}
              <line x1="354" y1="42" x2="354" y2="142" stroke="rgba(200,146,58,0.5)" strokeWidth="1.2" />
              <circle cx="354" cy="42" r="7" fill="#136F52" stroke="#F8F8F6" strokeWidth="2.5" />
              <text x="354" y="24" textAnchor="middle" fill="#4ADEB2" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                9.61 CGPA
              </text>
              <text x="354" y="162" textAnchor="middle" fill="#C8923A" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                FY B.Tech
              </text>
              <text x="354" y="177" textAnchor="middle" fill="#9BA6AF" fontSize="9" fontFamily="Manrope, sans-serif">
                NMIET ECE
              </text>
            </svg>

            <p className="text-[11px] font-mono text-[#F8F8F6]/55 border-t border-white/10 pt-3">
              SSC = 10th Standard Boards · HSC = 12th Standard Boards
            </p>
          </div>
        </div>

        {/* Editorial Numerical Archive Ledger */}
        <div
          ref={ledgerRowsRef}
          className="mt-8 divide-y divide-white/10 bg-[#12181E] border border-white/12 rounded-2xl px-6 sm:px-10"
        >
          {ACADEMIC_RECORDS.map((record, index) => (
            <article
              key={record.id}
              className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              {/* Oversized Tabular Counter + Animated Scale Rule */}
              <div className="md:col-span-5">
                <div className="flex items-baseline gap-2 font-display font-bold tracking-tight text-[#F8F8F6] tabular-nums">
                  <span
                    ref={(el) => {
                      counterRefs.current[index] = el;
                    }}
                    style={{ fontSize: 'clamp(2.85rem, 5.2vw, 4.5rem)' }}
                    className="leading-none"
                  >
                    {record.metricValue.toFixed(record.metricDecimals)}
                  </span>
                  <span className="font-mono text-base sm:text-lg font-medium text-[#4ADEB2]">
                    {record.metricSuffix}
                  </span>
                </div>

                <div className="mt-4 h-1.5 w-full max-w-xs bg-white/10 rounded-full overflow-hidden">
                  <div
                    ref={(el) => {
                      barRefs.current[index] = el;
                    }}
                    className="h-full bg-gradient-to-r from-[#136F52] to-[#C8923A] origin-left rounded-full"
                    style={{ transform: `scaleX(${record.metricRatio})` }}
                  />
                </div>
                <p className="font-mono text-xs text-[#F8F8F6]/60 mt-2">
                  {record.metricContext}
                </p>
              </div>

              {/* Record Details */}
              <div className="md:col-span-7 md:border-l border-white/12 md:pl-9">
                <p className="font-mono text-xs text-[#C8923A] mb-1.5">
                  Record {String(index + 1).padStart(2, '0')} · {record.boardTag}
                </p>
                <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#F8F8F6]">
                  {record.level}
                </h4>
                <p className="text-sm font-medium text-[#4ADEB2] mt-1">
                  {record.institution}
                </p>
                <p className="text-sm text-[#F8F8F6]/72 leading-relaxed mt-2.5 max-w-2xl">
                  {record.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
