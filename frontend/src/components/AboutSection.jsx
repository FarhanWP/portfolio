import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Database, Layout } from 'lucide-react';
import { useGsapContext } from '../hooks/useGsapContext.js';

const PILLARS = [
  {
    icon: Layout,
    title: 'Clean & Responsive Websites',
    desc: 'Websites that look sharp on every screen size, load fast, and feel natural for your visitors to browse.',
  },
  {
    icon: Code2,
    title: 'React & Interactive Interfaces',
    desc: 'Modern frontends built with React and smooth scroll animations so your brand stands out without feeling cluttered.',
  },
  {
    icon: Database,
    title: 'Complete Backend & Admin Panels',
    desc: 'Secure Node.js APIs, databases, and easy dashboards so you can manage your own content and data anytime.',
  },
];

export function AboutSection({ profile }) {
  const rootRef = useRef(null);

  useGsapContext(
    rootRef,
    (gsap) => {
      gsap.from('.about-header-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.about-left-card', {
        x: -44,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.about-pillar-card', {
        x: 44,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.about-accent-line', {
        scaleX: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    []
  );

  return (
    <section id="about" ref={rootRef} className="section section-alt">
      <div className="container">
        <div className="section-header about-header-reveal">
          <div>
            <p className="section-kicker">About Me</p>
            <h2 className="section-title">Who I Am & What I Build.</h2>
            <div className="section-title-accent about-accent-line" />
          </div>
          <p className="section-desc">
            Honest communication, clean code, and complete end-to-end delivery from design to launch.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card about-left-card">
            <h3 className="about-quote">{profile.aboutHeadline}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              {profile.aboutBio}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <span className="tech-tag">{profile.workingSince || 'Working Since 2021'}</span>
              <span className="tech-tag">{profile.yearsExperience} Experience</span>
              <span className="tech-tag">{profile.location}</span>
            </div>
            <Link to="/about" className="btn btn-ghost btn-sm">
              <span>Read My Full Story</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="about-pillars">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="pillar-item about-pillar-card">
                  <div className="pillar-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-navy)', marginBottom: 4 }}>
                      {pillar.title}
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
