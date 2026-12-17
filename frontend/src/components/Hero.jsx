import { useRef } from 'react';
import { ArrowRight, Award, Briefcase, Code2, Mail } from 'lucide-react';
import { gsap, useGsapContext } from '../hooks/useGsapContext.js';

export function Hero({ profile }) {
  const rootRef = useRef(null);
  const gridRef = useRef(null);
  const photoWrapRef = useRef(null);
  const photoCardRef = useRef(null);

  useGsapContext(
    rootRef,
    (g) => {
      const tl = g.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
      })
        .from(
          photoWrapRef.current,
          {
            y: 40,
            opacity: 0,
            scale: 0.94,
            duration: 0.88,
          },
          '-=0.5'
        )
        .from(
          '.hero-float-badge',
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.12,
          },
          '-=0.35'
        );

      g.to('.hero-float-badge', {
        y: -7,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-scrubbed portal exit depth effect
      g.to(gridRef.current, {
        scale: 0.94,
        y: -36,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    },
    []
  );

  function handleCardMove(e) {
    const card = photoCardRef.current;
    if (!card || window.matchMedia('(hover: none)').matches) return;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -9;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    gsap.to(card, {
      rotateX: rx,
      rotateY: ry,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out',
    });
  }

  function handleCardLeave() {
    const card = photoCardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.65,
      ease: 'elastic.out(1, 0.55)',
    });
  }

  function handleMagneticMove(e) {
    if (window.matchMedia('(hover: none)').matches) return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.24;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.24;
    gsap.to(btn, { x: dx, y: dy, duration: 0.28, ease: 'power2.out' });
  }

  function handleMagneticLeave(e) {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
  }

  return (
    <section id="top" ref={rootRef} className="hero">
      <div ref={gridRef} className="container hero__grid">
        <div>
          {profile.isAvailable && (
            <div className="availability-pill hero-stagger">
              <span className="pulse-dot" />
              <span>{profile.availabilityText}</span>
            </div>
          )}

          <p className="hero__eyebrow hero-stagger">
            {profile.heroEyebrow} · {profile.workingSince || 'Working Since 2021'}
          </p>

          <h1 className="hero__title hero-stagger">
            {profile.heroTitleLine1}{' '}
            <span className="accent-word">{profile.heroTitleLine2}</span>{' '}
            {profile.heroTitleLine3}
          </h1>

          <p className="hero__subtitle hero-stagger">{profile.heroSubtitle}</p>

          <div className="hero__cta-row hero-stagger">
            <a
              href="#projects"
              className="btn btn-primary"
              data-cursor="EXPLORE"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              <span>View My Work</span>
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="btn btn-ghost"
              data-cursor="SAY HELLO"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              <Mail size={16} />
              <span>Let’s Talk</span>
            </a>
          </div>

          <div className="hero-metrics hero-stagger">
            <div className="hero-metric-card">
              <div className="hero-metric__val">{profile.yearsExperience}</div>
              <div className="hero-metric__lbl">Experience</div>
            </div>
            <div className="hero-metric-card">
              <div className="hero-metric__val">{profile.projectsShipped}</div>
              <div className="hero-metric__lbl">Delivered</div>
            </div>
            <div className="hero-metric-card">
              <div className="hero-metric__val">{profile.uptimeRecord}</div>
              <div className="hero-metric__lbl">Active Track</div>
            </div>
          </div>
        </div>

        <div ref={photoWrapRef} className="hero-photo-wrap">
          <div className="hero-photo-glow" aria-hidden="true" />
          <div
            ref={photoCardRef}
            className="hero-photo-card"
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
          >
            <div className="hero-photo-bar">
              <span>{profile.name || 'Muhammad Farhan'} · Full Stack Developer</span>
              <span className="hero-photo-status">
                <span className="pulse-dot" style={{ width: 6, height: 6 }} />
                Active
              </span>
            </div>

            <div className="hero-photo-frame">
              <img
                src={profile.heroImage || '/uploads/farhan-profile.jpg'}
                alt={profile.heroImageAlt || `${profile.name} — Full Stack Developer`}
              />
            </div>

            <div className="hero-floating-stack hero-float-badge">
              <Code2 size={14} color="#7CC4FF" />
              <span>React · Node.js · Three.js</span>
            </div>

            <div className="hero-floating-badge hero-float-badge">
              <div className="hero-floating-badge__icon">
                <Briefcase size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: 'var(--text-navy)', fontSize: '0.95rem' }}>
                  {profile.yearsExperience} Experience
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Award size={13} color="var(--brand-blue)" />
                  <span>{profile.workingSince || 'Working Since 2021'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
