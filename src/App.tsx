import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSiteMotion } from './lib/useSiteMotion';
import { sectionIds, type SectionId } from './lib/nav';
import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import BackgroundSection from './components/BackgroundSection';
import ConnectSection from './components/ConnectSection';
import SiteFooter from './components/SiteFooter';

const INERT_SELECTORS = 'main, .footer, .topbar, .skip-link';

export default function App() {
  const siteRef = useRef<HTMLDivElement>(null);

  useSiteMotion(siteRef);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [topbarScrolled, setTopbarScrolled] = useState(false);
  const [activeExperience, setActiveExperience] = useState<number | null>(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const wasMenuOpenRef = useRef(false);

  useEffect(() => {
    const button = menuButtonRef.current;
    if (!button) return;
    const closeWhenHidden = () => {
      if (!button.getClientRects().length) setMenuOpen(false);
    };
    const observer = new ResizeObserver(closeWhenHidden);
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setTopbarScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: [0, 0.15, 0.35, 0.55] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    document.body.style.overflowY = menuOpen ? 'hidden' : '';
    document.querySelectorAll<HTMLElement>(INERT_SELECTORS).forEach((element) => {
      element.inert = menuOpen;
    });
    return () => {
      document.body.style.overflowY = '';
      document.querySelectorAll<HTMLElement>(INERT_SELECTORS).forEach((element) => {
        element.inert = false;
      });
    };
  }, [menuOpen]);

  useLayoutEffect(() => {
    if (wasMenuOpenRef.current && !menuOpen) {
      const focused = document.activeElement;
      if (focused === document.body || focused?.closest('#mobile-navigation')) {
        const target = menuButtonRef.current?.getClientRects().length
          ? menuButtonRef.current
          : document.querySelector<HTMLElement>('.brand-mark');
        target?.focus({ preventScroll: true });
      }
    }
    wasMenuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const drawer = document.getElementById('mobile-navigation');
      if (!drawer) return;

      const focusables = drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const focusFrame = window.requestAnimationFrame(() => firstMenuLinkRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleToggleExperience = useCallback((index: number) => {
    setActiveExperience((current) => (current === index ? null : index));
  }, []);

  return (
    <div ref={siteRef} className="site-shell">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader
        topbarScrolled={topbarScrolled}
        menuOpen={menuOpen}
        activeSection={activeSection}
        menuButtonRef={menuButtonRef}
        firstMenuLinkRef={firstMenuLinkRef}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main id="main" className="page" tabIndex={-1}>
        <HeroSection />
        <ExperienceSection
          activeExperience={activeExperience}
          onToggleExperience={handleToggleExperience}
        />
        <ProjectsSection />
        <SkillsSection />
        <BackgroundSection />
        <ConnectSection />
      </main>

      <SiteFooter />
    </div>
  );
}
