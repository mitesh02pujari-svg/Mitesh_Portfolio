import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, CHAPTERS, PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeChapterId: string;
  scrollProgress: number;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({
  activeChapterId,
  scrollProgress,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#0B0E11]/95 text-[#F8F8F6] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Uploaded MP Logo + Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0"
          aria-label={`${PERSONAL_INFO.name} — Return to top`}
        >
          <span className="h-9 w-9 rounded-md overflow-hidden bg-[#06080A] border border-white/15 flex items-center justify-center shrink-0">
            <img
              src={BRAND_ASSETS.mpLogo}
              alt="MP logo"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover scale-110"
            />
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-[#F8F8F6]">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = activeChapterId === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(chapter.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#C8923A]'
                    : 'text-[#F8F8F6]/75 hover:text-[#F8F8F6]'
                }`}
              >
                {chapter.navLabel}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C8923A] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#136F52] hover:bg-[#0E563F] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact Me
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-white/15 text-[#F8F8F6] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-white/5 overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#136F52] to-[#C8923A] origin-left will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-[#0B0E11] text-[#F8F8F6] border-t border-white/10 z-40 overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-lg mx-auto px-6 py-8 flex flex-col gap-1"
          >
            {CHAPTERS.map((chapter) => {
              const isActive = activeChapterId === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(chapter.id);
                  }}
                  className={`flex items-baseline justify-between py-4 border-b border-white/10 transition-colors ${
                    isActive ? 'text-[#C8923A]' : 'text-[#F8F8F6]'
                  }`}
                >
                  <span className="font-display text-2xl font-semibold tracking-tight">
                    {chapter.navLabel}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#F8F8F6]/55">
                    {chapter.number} / {chapter.label}
                  </span>
                </a>
              );
            })}

            <div className="pt-8">
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="w-full py-3.5 px-5 text-sm font-medium text-white bg-[#136F52] hover:bg-[#0E563F] rounded-md transition-colors cursor-pointer"
              >
                Start a Conversation
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
