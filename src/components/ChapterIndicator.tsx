import { useState } from 'react';
import { CHAPTERS } from '../data/portfolioData';

interface ChapterIndicatorProps {
  activeChapterId: string;
  onNavigate: (sectionId: string) => void;
}

export default function ChapterIndicator({
  activeChapterId,
  onNavigate,
}: ChapterIndicatorProps) {
  const [expanded, setExpanded] = useState(false);

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const current = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  return (
    <aside
      aria-label="Chapter scroll index"
      className="hidden lg:block fixed bottom-6 right-6 z-40"
    >
      {expanded && (
        <div className="mb-2 bg-[#0B0E11] text-[#F8F8F6] border border-white/15 rounded-lg p-2 min-w-[214px] shadow-lg">
          <div className="flex flex-col">
            {CHAPTERS.map((chapter) => {
              const isCurrent = chapter.id === current.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    onNavigate(chapter.id);
                    setExpanded(false);
                  }}
                  className={`flex items-center justify-between gap-4 px-3 py-2 text-left text-xs rounded transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#136F52] text-white font-medium'
                      : 'text-[#F8F8F6]/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono tabular-nums">{chapter.number}</span>
                  <span className="flex-1 truncate">{chapter.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-label={`Current chapter ${current.number} ${current.label}. Toggle chapter directory.`}
        className="flex items-center gap-3.5 bg-[#0B0E11] text-[#F8F8F6] border border-white/18 hover:border-[#C8923A] rounded-lg px-4 py-2.5 transition-colors cursor-pointer shadow-md"
      >
        <span className="font-mono text-xs font-semibold tabular-nums text-[#C8923A]">
          {current.number}
        </span>
        <span className="text-white/25 text-xs" aria-hidden="true">
          /
        </span>
        <span className="font-mono text-xs text-[#F8F8F6] whitespace-nowrap">
          {current.label}
        </span>
        <span
          aria-hidden="true"
          className="w-10 h-[2px] bg-white/15 overflow-hidden rounded-full"
        >
          <span
            className="block h-full bg-[#136F52] transition-transform duration-300 origin-left"
            style={{
              transform: `scaleX(${(activeIndex + 1) / CHAPTERS.length})`,
            }}
          />
        </span>
      </button>
    </aside>
  );
}
