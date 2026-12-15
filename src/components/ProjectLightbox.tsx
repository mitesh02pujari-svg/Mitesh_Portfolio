import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectImage } from '../data/portfolioData';

export interface LightboxPayload {
  projectTitle: string;
  images: ProjectImage[];
  currentIndex: number;
}

interface ProjectLightboxProps {
  payload: LightboxPayload | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export default function ProjectLightbox({
  payload,
  onClose,
  onChangeIndex,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!payload) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && payload.images.length > 1) {
        onChangeIndex((payload.currentIndex + 1) % payload.images.length);
      } else if (e.key === 'ArrowLeft' && payload.images.length > 1) {
        onChangeIndex(
          (payload.currentIndex - 1 + payload.images.length) %
            payload.images.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [payload, onClose, onChangeIndex]);

  if (!payload) return null;

  const currentImage = payload.images[payload.currentIndex];
  if (!currentImage) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${payload.projectTitle} fullscreen preview`}
      className="fixed inset-0 z-[100] bg-[#0B0E11]/95 flex flex-col justify-between p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="max-w-[1360px] w-full mx-auto flex items-center justify-between gap-4 text-[#F8F8F6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="font-mono text-xs text-[#C8923A]">
            {payload.projectTitle} · {currentImage.label}
          </p>
          <p className="text-sm text-[#F8F8F6] truncate mt-0.5">
            {currentImage.caption}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen preview"
          className="h-11 w-11 rounded-lg border border-white/20 text-[#F8F8F6] hover:bg-white/10 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className="relative flex-1 max-w-[1360px] w-full mx-auto my-5 flex items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain rounded-lg border border-white/15 bg-[#080A0D]"
        />

        {payload.images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                onChangeIndex(
                  (payload.currentIndex - 1 + payload.images.length) %
                    payload.images.length
                )
              }
              aria-label="Previous view"
              className="absolute left-2 sm:left-4 h-11 w-11 rounded-lg bg-[#0B0E11]/90 border border-white/20 text-white hover:bg-[#136F52] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeIndex((payload.currentIndex + 1) % payload.images.length)
              }
              aria-label="Next view"
              className="absolute right-2 sm:right-4 h-11 w-11 rounded-lg bg-[#0B0E11]/90 border border-white/20 text-white hover:bg-[#136F52] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      <div
        className="max-w-[1360px] w-full mx-auto flex items-center justify-between gap-4 text-xs font-mono text-[#F8F8F6]/70"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="tabular-nums">
          View {payload.currentIndex + 1} of {payload.images.length}
        </span>

        {payload.images.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto">
            {payload.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => onChangeIndex(idx)}
                className={`px-3 py-1.5 rounded text-xs transition-colors whitespace-nowrap cursor-pointer ${
                  idx === payload.currentIndex
                    ? 'bg-[#136F52] text-white'
                    : 'bg-white/10 text-[#F8F8F6]/75 hover:bg-white/20'
                }`}
              >
                {img.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
