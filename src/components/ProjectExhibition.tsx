import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, Lock, Maximize2 } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategoryGroup,
  type ProjectItem,
} from '../data/portfolioData';
import GhostDataPipelineDiagram from './ProjectSchematic';
import ProjectLightbox, { type LightboxPayload } from './ProjectLightbox';
import { GitHubIcon } from './SocialIcons';

gsap.registerPlugin(ScrollTrigger);

const FILTER_OPTIONS: { id: ProjectCategoryGroup; label: string }[] = [
  { id: 'all', label: 'All 09 Projects' },
  { id: 'live', label: 'Live Screenshots' },
  { id: 'web', label: 'Web Applications' },
  { id: 'systems', label: 'AI & Systems' },
];

interface ProjectVisualFrameProps {
  project: ProjectItem;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

function ProjectVisualFrame({
  project,
  onOpenLightbox,
}: ProjectVisualFrameProps) {
  const [activeTab, setActiveTab] = useState<'image' | 'diagram'>('image');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [imageError, setImageError] = useState(false);

  const hasImages = Boolean(project.images && project.images.length > 0);
  const activeImage = hasImages ? project.images![activeImageIdx] : null;
  const isConceptWeb = activeImage?.kind === 'concept-web';

  return (
    <div className="flex flex-col h-full">
      {/* Crisp Architectural Browser/Media Viewport */}
      <div className="project-media-box relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-[#0D1114]/12 bg-[#0B0E11]">
        {activeTab === 'diagram' && project.hasPipelineDiagram ? (
          <GhostDataPipelineDiagram />
        ) : activeImage && !imageError ? (
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                projectTitle: project.title,
                images: project.images!,
                currentIndex: activeImageIdx,
              })
            }
            aria-label={`Inspect ${project.title} — ${activeImage.label} in fullscreen`}
            className="group relative w-full h-full flex items-center justify-center bg-[#F2F3EE] cursor-pointer text-left overflow-hidden"
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImageError(true)}
              className={`project-media-img w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                isConceptWeb ? 'object-cover' : 'object-contain p-1.5 sm:p-2'
              }`}
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0E11]/65 via-[#0B0E11]/20 to-transparent" />
            <span className="absolute bottom-3 left-3 font-mono text-[11px] text-[#F8F8F6] bg-[#0B0E11]/85 px-2.5 py-1 rounded">
              {isConceptWeb
                ? 'Concept Website Preview'
                : 'Live Application Screenshot'}
            </span>
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0B0E11]/88 text-[#F8F8F6] text-xs font-medium group-hover:bg-[#136F52] transition-colors">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Fullscreen</span>
            </span>
          </button>
        ) : project.logoAsset ? (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center p-8 sm:p-12">
            <img
              src={project.logoAsset.src}
              alt={project.logoAsset.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="max-h-56 w-auto object-contain"
            />
            <p className="mt-5 font-mono text-xs text-[#475159]">
              Uploaded ORCA Marine Intelligence Identity Mark
            </p>
          </div>
        ) : null}
      </div>

      {/* Caption & Multi-View / Diagram Switcher */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#475159] leading-snug max-w-xl">
          {activeTab === 'diagram'
            ? 'Interactive pipeline architecture showing Finding, Remediation, and Verification stages.'
            : activeImage?.caption ?? 'Official project identity showcase.'}
        </p>

        {((project.images && project.images.length > 1) ||
          project.hasPipelineDiagram) && (
          <div
            role="tablist"
            aria-label={`${project.title} views`}
            className="inline-flex items-center gap-1 p-1 bg-[#EFEFE9] rounded-lg shrink-0"
          >
            {project.images?.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                role="tab"
                aria-selected={activeTab === 'image' && idx === activeImageIdx}
                onClick={() => {
                  setActiveTab('image');
                  setImageError(false);
                  setActiveImageIdx(idx);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'image' && idx === activeImageIdx
                    ? 'bg-white text-[#0D1114] shadow-xs'
                    : 'text-[#475159] hover:text-[#0D1114]'
                }`}
              >
                {img.label}
              </button>
            ))}

            {project.hasPipelineDiagram && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'diagram'}
                onClick={() => setActiveTab('diagram')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'diagram'
                    ? 'bg-white text-[#0D1114] shadow-xs'
                    : 'text-[#475159] hover:text-[#0D1114]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Pipeline Diagram</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectExhibition() {
  const listRef = useRef<HTMLDivElement>(null);
  const [selectedFilter, setSelectedFilter] =
    useState<ProjectCategoryGroup>('all');
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  const visibleProjects =
    selectedFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup.includes(selectedFilter));

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!listRef.current) return;

      const slides = Array.from(
        listRef.current.querySelectorAll<HTMLElement>('.project-vertical-slide')
      );

      slides.forEach((slide) => {
        const rule = slide.querySelector<HTMLElement>('.slide-brass-rule');
        const img = slide.querySelector<HTMLElement>('.project-media-img');

        gsap.fromTo(
          slide,
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: slide,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: slide,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.05 },
            {
              scale: 1,
              duration: 1.05,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: slide,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });
    });

    ScrollTrigger.refresh();

    return () => {
      mm.revert();
    };
  }, [selectedFilter]);

  const handleJumpToProject = (projectId: string) => {
    const el = document.getElementById(`project-slide-${projectId}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#F8F8F6] border-t hairline-rule py-24 lg:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b hairline-rule">
          <div>
            <p className="font-mono text-xs text-[#136F52] mb-3">
              04 / Complete Project Exhibition
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1114]"
            >
              All nine engineering builds
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#475159] leading-relaxed">
            Every project presented in its own unobstructed vertical slide—
            combining full-stack web applications, decision agents, technical
            orchestration, and marine intelligence concepts.
          </p>
        </div>

        {/* Interactive Category Filter + Quick Vertical Jump Index */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b hairline-rule">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEFE9] rounded-lg self-start"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = selectedFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(opt.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0B0E11] text-[#F8F8F6]'
                      : 'text-[#475159] hover:text-[#0D1114]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {visibleProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => handleJumpToProject(proj.id)}
                className="px-2.5 py-1.5 text-xs font-mono tabular-nums rounded-md bg-white border hairline-rule text-[#475159] hover:text-[#136F52] hover:border-[#136F52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title={`Jump to ${proj.title}`}
              >
                {proj.index} · {proj.title}
              </button>
            ))}
          </div>
        </div>

        {/* UNIFIED VERTICAL EXHIBITION SLIDES (01 through 09 — Zero Overlap, Full Visibility) */}
        <div ref={listRef} className="mt-12 space-y-12 lg:space-y-16">
          {visibleProjects.map((project, idx) => {
            const mediaFirst = idx % 2 === 0;
            return (
              <article
                key={project.id}
                id={`project-slide-${project.id}`}
                className="project-vertical-slide bg-white border hairline-rule rounded-2xl p-6 sm:p-8 lg:p-11 overflow-hidden"
              >
                {/* Animated Brass Accent Top Bar & Slide Header */}
                <div className="mb-7">
                  <div
                    aria-hidden="true"
                    className="slide-brass-rule h-[2px] w-full bg-gradient-to-r from-[#136F52] via-[#C8923A] to-transparent origin-left mb-4"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#475159]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[#136F52] font-semibold tabular-nums">
                        Project {project.index} /{' '}
                        {String(PROJECTS.length).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.visibility}</span>
                    </div>
                    <span className="text-[#C8923A]">
                      {project.images?.[0]?.kind === 'screenshot'
                        ? 'Live App Screenshots'
                        : project.logoAsset
                        ? 'Project Identity Asset'
                        : 'Website Interface Preview'}
                    </span>
                  </div>
                </div>

                {/* Alternating Two-Column Unobstructed Slide Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div
                    className={`lg:col-span-7 ${
                      mediaFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <ProjectVisualFrame
                      project={project}
                      onOpenLightbox={setLightbox}
                    />
                  </div>

                  <div
                    className={`lg:col-span-5 flex flex-col justify-between h-full ${
                      mediaFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0D1114]">
                        {project.title}
                      </h3>

                      {project.subtitle && (
                        <p className="text-sm font-semibold text-[#136F52] mt-1">
                          {project.subtitle}
                        </p>
                      )}

                      {project.context && (
                        <p className="mt-2.5 text-xs font-medium text-[#C8923A]">
                          {project.context}
                        </p>
                      )}

                      <p className="mt-4 text-sm sm:text-base text-[#475159] leading-relaxed">
                        {project.overview}
                      </p>

                      <ul className="mt-5 space-y-2 border-t hairline-rule pt-4 text-sm text-[#0D1114]">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 leading-snug"
                          >
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-[#136F52] mt-0.5 shrink-0"
                            >
                              —
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {project.metrics && project.metrics.length > 0 && (
                        <div className="mt-5 pt-4 border-t hairline-rule flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs tabular-nums">
                          {project.metrics.map((metric, mIdx) => (
                            <span
                              key={metric}
                              className="flex items-center gap-4"
                            >
                              <span className="font-semibold text-[#136F52]">
                                {metric}
                              </span>
                              {mIdx < project.metrics!.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="text-[#0D1114]/25"
                                >
                                  ·
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Stack & Verified Action */}
                    <div className="mt-6 pt-5 border-t hairline-rule space-y-4">
                      <p className="text-xs text-[#475159] leading-relaxed">
                        <span className="font-mono font-semibold text-[#0D1114] mr-2">
                          Stack:
                        </span>
                        {project.technologies.join(' · ')}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0B0E11] hover:bg-[#136F52] rounded-md transition-colors whitespace-nowrap"
                          >
                            <GitHubIcon className="w-4 h-4" />
                            <span>View on GitHub</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#475159] bg-[#EFEFE9] border hairline-rule rounded-md">
                            <Lock className="w-3.5 h-3.5 text-[#C8923A] shrink-0" />
                            <span>
                              {project.visibility === 'Private'
                                ? 'Private Repository'
                                : 'Showcase Identity'}
                            </span>
                          </span>
                        )}

                        {project.repoStatusNote && (
                          <p className="text-xs text-[#475159] leading-snug max-w-sm">
                            {project.repoStatusNote}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen High-Res Viewer */}
      <ProjectLightbox
        payload={lightbox}
        onClose={() => setLightbox(null)}
        onChangeIndex={(nextIndex) =>
          setLightbox((prev) =>
            prev ? { ...prev, currentIndex: nextIndex } : null
          )
        }
      />
    </section>
  );
}
