import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS } from './data/portfolioData';
import Navbar from './components/Navbar';
import ChapterIndicator from './components/ChapterIndicator';
import OfficeEntrance from './components/OfficeEntrance';
import AboutWorkspace from './components/AboutWorkspace';
import EngineeringLab from './components/EngineeringLab';
import ProjectExhibition from './components/ProjectExhibition';
import ExperienceTimeline from './components/ExperienceTimeline';
import AcademicArchive from './components/AcademicArchive';
import CollaborationRoom from './components/CollaborationRoom';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    const navOffset = 64;
    const rectTop = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, rectTop - navOffset + 2),
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;

      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(progress);

      // Anchor line 34% down the viewport ensures the visible section always wins
      // regardless of GSAP pin spacers or dynamic image heights.
      const anchorY = window.innerHeight * 0.34;
      let matchedId = CHAPTERS[0].id;

      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY && rect.bottom > anchorY) {
          matchedId = chapter.id;
          break;
        }
        if (rect.top <= anchorY) {
          matchedId = chapter.id;
        }
      }

      // Only force final chapter when actually resting at the bottom of the page
      if (window.scrollY + window.innerHeight >= docEl.scrollHeight - 24) {
        matchedId = CHAPTERS[CHAPTERS.length - 1].id;
      }

      setActiveChapterId((prev) => (prev === matchedId ? prev : matchedId));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    let resizeTimer: number | undefined;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        updateActiveSection();
      }, 180);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.clearTimeout(resizeTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#0D1114]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:bg-[#136F52] focus:text-white focus:rounded-md focus:text-sm"
      >
        Skip to main content
      </a>

      <Navbar
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        <OfficeEntrance
          onExploreProjects={() => handleNavigate('projects')}
          onContact={() => handleNavigate('contact')}
        />
        <AboutWorkspace />
        <EngineeringLab />
        <ProjectExhibition />
        <ExperienceTimeline />
        <AcademicArchive />
        <CollaborationRoom />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ChapterIndicator
        activeChapterId={activeChapterId}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
