import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { api } from '../services/api.js';
import { gsap, ScrollTrigger, useGsapContext } from '../hooks/useGsapContext.js';
import { ThreeScrollWorld } from '../components/ThreeScrollWorld.jsx';
import { Navbar } from '../components/Navbar.jsx';
import { Hero } from '../components/Hero.jsx';
import { MarqueeBanner } from '../components/MarqueeBanner.jsx';
import { AboutSection } from '../components/AboutSection.jsx';
import { ProjectsShowcase } from '../components/ProjectsShowcase.jsx';
import { ProjectModal } from '../components/ProjectModal.jsx';
import { SkillsSection } from '../components/SkillsSection.jsx';
import { ExperienceTimeline } from '../components/ExperienceTimeline.jsx';
import { ContactSection } from '../components/ContactSection.jsx';
import { Footer } from '../components/Footer.jsx';
import { Preloader } from '../components/Preloader.jsx';
import { CustomCursor } from '../components/CustomCursor.jsx';
import { PlatformShowcase } from '../components/PlatformShowcase.jsx';

export function PortfolioPage() {
  const pageRef = useRef(null);
  const scrollBarRef = useRef(null);

  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [isPreloading, setIsPreloading] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .getPortfolio()
      .then((payload) => {
        if (active) {
          setData(payload);
          setIsPreloading(true);
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to connect to CMS backend.');
      });

    return () => {
      active = false;
    };
  }, []);

  // Butter-smooth Lenis inertia scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    if (!data) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;
      e.preventDefault();
      lenis.scrollTo(targetEl, { offset: hash === '#top' ? 0 : -72 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, [Boolean(data)]);

  useGsapContext(
    pageRef,
    (g) => {
      if (!data || !scrollBarRef.current) return;

      g.to(scrollBarRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: pageRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });
    },
    [Boolean(data)]
  );

  if (error) {
    return (
      <div className="container" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <div className="admin-card" style={{ maxWidth: 480, textAlign: 'center' }}>
          <h2 style={{ color: 'var(--text-navy)', marginBottom: 8 }}>CMS Backend Offline</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>{error}</p>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: 'var(--text-secondary)' }}>
        <span>Loading Muhammad Farhan Portfolio...</span>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="portfolio-page">
      {isPreloading && (
        <Preloader
          onDone={() => setIsPreloading(false)}
        />
      )}
      <ThreeScrollWorld />

      <div className="scroll-rail" aria-hidden="true">
        <div ref={scrollBarRef} className="scroll-rail__bar" />
      </div>

      <div className="page-content-layer">
        <Navbar profile={data.profile} />

        <main>
          <Hero profile={data.profile} />
          <MarqueeBanner items={data.profile?.marqueeItems} />
          <AboutSection profile={data.profile} />
          <PlatformShowcase />
          <ProjectsShowcase
            projects={data.projects}
            onSelectProject={(project) => setSelectedProject(project)}
          />
          <SkillsSection skills={data.skills} />
          <ExperienceTimeline experiences={data.experiences} />
          <ContactSection profile={data.profile} />
        </main>

        <Footer profile={data.profile} />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CustomCursor />
    </div>
  );
}
