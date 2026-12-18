import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { api } from '../services/api.js';
import { gsap, ScrollTrigger, useGsapContext } from '../hooks/useGsapContext.js';
import { Navbar } from '../components/Navbar.jsx';
import { Footer } from '../components/Footer.jsx';
import { CustomCursor } from '../components/CustomCursor.jsx';

export function AboutPage() {
  const pageRef = useRef(null);
  const portraitRef = useRef(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    api
      .getPortfolio()
      .then((payload) => {
        if (active) setData(payload);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load about profile.');
      });
    return () => {
      active = false;
    };
  }, []);

  const profile = data?.profile || {};
  const aboutPage = data?.aboutPage || {};
  const skills = data?.skills || [];
  const experiences = data?.experiences || [];
  const projects = data?.projects || [];

  const groupedSkills = useMemo(() => {
    const groups = new Map();
    skills.forEach((skill) => {
      const cat = skill.category || 'Core';
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(skill);
    });
    return Array.from(groups.entries());
  }, [skills]);

  useGsapContext(
    pageRef,
    (g) => {
      if (!data) return;
      g.from('.abt-hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      g.from('.abt-reveal-card', {
        y: 28,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.abt-story-section',
          start: 'top 82%',
          once: true,
        },
      });
      ScrollTrigger.refresh();
    },
    [Boolean(data)]
  );

  function handlePortraitMove(e) {
    const card = portraitRef.current;
    if (!card || window.matchMedia('(hover: none)').matches) return;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    gsap.to(card, {
      rotateX: rx,
      rotateY: ry,
      transformPerspective: 1100,
      duration: 0.35,
      ease: 'power2.out',
    });
  }

  function handlePortraitLeave() {
    if (!portraitRef.current) return;
    gsap.to(portraitRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.55,
      ease: 'power3.out',
    });
  }

  if (error) {
    return (
      <div className="container" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <div className="admin-card" style={{ maxWidth: 480, textAlign: 'center' }}>
          <h2 style={{ color: 'var(--text-navy)', marginBottom: 8 }}>Profile Unavailable</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>{error}</p>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: 'var(--text-secondary)' }}>
        <span>Loading About Muhammad Farhan...</span>
      </div>
    );
  }

  const storyParagraphs =
    Array.isArray(aboutPage.storyParagraphs) && aboutPage.storyParagraphs.length > 0
      ? aboutPage.storyParagraphs
      : [profile.aboutBio].filter(Boolean);

  const quickFacts =
    Array.isArray(aboutPage.quickFacts) && aboutPage.quickFacts.length > 0
      ? aboutPage.quickFacts
      : [
          { label: 'Based In', value: profile.location || 'Pakistan · Available Worldwide' },
          { label: 'Experience', value: profile.workingSince || 'Working Since 2021' },
        ];

  const principles = Array.isArray(aboutPage.principles) ? aboutPage.principles : [];

  return (
    <div ref={pageRef} className="portfolio-page about-page">
      <Navbar profile={profile} />

      <main>
        {/* HERO MASTHEAD WITH PERSONAL PORTRAIT */}
        <section className="abt-hero">
          <div className="container">
            <nav className="services-breadcrumb abt-hero-anim" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>About</span>
            </nav>

            <div className="abt-hero__grid">
              <div className="abt-hero__copy">
                <div className="abt-hero__badges abt-hero-anim">
                  <span className="services-hero__pill" style={{ marginBottom: 0 }}>
                    <Sparkles size={14} />
                    {aboutPage.eyebrow || `About ${profile.name || 'Muhammad Farhan'}`}
                  </span>
                  {profile.isAvailable && (
                    <span className="abt-status-pill">
                      <span className="pulse-dot" />
                      {profile.availabilityText || 'Open for New Projects'}
                    </span>
                  )}
                </div>

                <h1 className="abt-hero__title abt-hero-anim">
                  {aboutPage.headline ||
                    profile.aboutHeadline ||
                    'Building fast, clean & reliable web experiences since 2021.'}
                </h1>

                <p className="abt-hero__lead abt-hero-anim">
                  {aboutPage.introLead || profile.heroSubtitle}
                </p>

                <div className="abt-hero__actions abt-hero-anim">
                  <Link to="/portfolio" className="btn btn-primary">
                    <span>Explore My Work</span>
                    <ArrowRight size={16} />
                  </Link>
                  <a href="/#contact" className="btn btn-ghost">
                    <Mail size={15} />
                    <span>Let&apos;s Work Together</span>
                  </a>
                </div>

                <div className="abt-socials abt-hero-anim">
                  {profile.linkedinUrl && (
                    <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="abt-social-chip">
                      <Linkedin size={15} />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {profile.githubUrl && (
                    <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="abt-social-chip">
                      <Github size={15} />
                      <span>GitHub</span>
                    </a>
                  )}
                  {profile.email && (
                    <a href={`mailto:${profile.email}`} className="abt-social-chip">
                      <Mail size={15} />
                      <span>{profile.email}</span>
                    </a>
                  )}
                  {profile.location && (
                    <span className="abt-social-chip abt-social-chip--static">
                      <MapPin size={15} />
                      <span>{profile.location}</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="abt-portrait-col abt-hero-anim">
                <div
                  ref={portraitRef}
                  className="abt-portrait-card"
                  onMouseMove={handlePortraitMove}
                  onMouseLeave={handlePortraitLeave}
                >
                  <div className="abt-portrait-card__top">
                    <span className="abt-portrait-monogram">{profile.monogram || 'MF'}</span>
                    <span className="abt-portrait-since">
                      <Award size={13} />
                      {profile.workingSince || 'Working Since 2021'}
                    </span>
                  </div>

                  <div className="abt-portrait-frame">
                    <img
                      src={profile.heroImage || '/uploads/farhan-profile.jpg'}
                      alt={profile.heroImageAlt || `${profile.name || 'Muhammad Farhan'} Portrait`}
                    />
                  </div>

                  <div className="abt-portrait-caption">
                    <div>
                      <strong>{profile.name || 'Muhammad Farhan'}</strong>
                      <span>{profile.role || 'Full Stack & Sr. CMS Developer'}</span>
                    </div>
                    <span className="abt-portrait-live">Active</span>
                  </div>
                </div>

                <div className="abt-metrics-strip">
                  <div className="abt-metric">
                    <strong>{profile.yearsExperience || '5+ Years'}</strong>
                    <span>Experience</span>
                  </div>
                  <div className="abt-metric">
                    <strong>{profile.projectsShipped || '35+ Projects'}</strong>
                    <span>Shipped</span>
                  </div>
                  <div className="abt-metric">
                    <strong>{projects.length}</strong>
                    <span>Case Studies</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PERSONAL STORY & QUICK FACTS DOSSIER */}
        <section className="abt-story-section">
          <div className="container abt-story__grid">
            <div className="abt-story-col">
              <div className="abt-section-label">01 / My Story</div>
              <h2 className="abt-section-heading">
                {profile.aboutHeadline || 'Practical code, clean design, and websites that help your business grow.'}
              </h2>

              <div className="abt-story-paragraphs">
                {storyParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                {profile.aboutBio && !storyParagraphs.includes(profile.aboutBio) && (
                  <p>{profile.aboutBio}</p>
                )}
              </div>

              {aboutPage.quote && (
                <blockquote className="abt-quote-card">
                  <p>&ldquo;{aboutPage.quote}&rdquo;</p>
                  <footer>— {profile.name || 'Muhammad Farhan'}</footer>
                </blockquote>
              )}
            </div>

            <aside className="abt-facts-card abt-reveal-card">
              <div className="abt-section-label">Profile Snapshot</div>
              <h3>At a Glance</h3>
              <dl className="abt-facts-list">
                {quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="abt-facts-card__footer">
                <Link to="/services" className="btn btn-ghost btn-sm" style={{ width: '100%' }}>
                  <span>View Services & Stacks</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* HOW I WORK / PRINCIPLES */}
        {principles.length > 0 && (
          <section className="abt-principles-section">
            <div className="container">
              <div className="abt-section-header">
                <div>
                  <div className="abt-section-label">02 / Approach</div>
                  <h2 className="abt-section-heading">How I Build Every Project</h2>
                </div>
                <p className="abt-section-sub">
                  Honest communication, clean architecture, and reliable delivery from discovery to launch.
                </p>
              </div>

              <div className="abt-principles-grid">
                {principles.map((item, idx) => (
                  <article key={item.title} className="abt-principle-card abt-reveal-card">
                    <span className="abt-principle-num">{String(idx + 1).padStart(2, '0')}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SKILLS & CAPABILITIES */}
        {groupedSkills.length > 0 && (
          <section className="abt-skills-section">
            <div className="container">
              <div className="abt-section-header">
                <div>
                  <div className="abt-section-label">03 / Capabilities</div>
                  <h2 className="abt-section-heading">Technical Stack & Mastery</h2>
                </div>
                <p className="abt-section-sub">
                  Full-stack engineering paired with production WordPress, Elementor, WooCommerce, and Shopify expertise.
                </p>
              </div>

              <div className="abt-skills-groups">
                {groupedSkills.map(([category, items]) => (
                  <div key={category} className="abt-skill-group">
                    <div className="abt-skill-group__head">
                      <Code2 size={16} />
                      <span>{category}</span>
                    </div>
                    <div className="abt-skill-list">
                      {items.map((skill) => (
                        <div key={skill.id} className="abt-skill-item">
                          <div className="abt-skill-item__top">
                            <strong>{skill.name}</strong>
                            <span>{skill.level}%</span>
                          </div>
                          <div className="abt-skill-bar" aria-hidden="true">
                            <div style={{ width: `${Math.min(Math.max(skill.level || 80, 10), 100)}%` }} />
                          </div>
                          {skill.summary && <p>{skill.summary}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CAREER TIMELINE */}
        {experiences.length > 0 && (
          <section className="abt-experience-section">
            <div className="container">
              <div className="abt-section-header">
                <div>
                  <div className="abt-section-label">04 / Career Journey</div>
                  <h2 className="abt-section-heading">Professional Experience</h2>
                </div>
                <p className="abt-section-sub">
                  From early internships to Senior CMS & Full Stack Developer roles across product and agency teams.
                </p>
              </div>

              <div className="abt-exp-grid">
                {experiences.map((exp, idx) => (
                  <article key={exp.id} className="abt-exp-card">
                    <div className="abt-exp-card__top">
                      <span className="abt-exp-period">
                        <Briefcase size={13} />
                        {exp.period}
                      </span>
                      <span className="abt-exp-loc">{exp.location}</span>
                    </div>

                    <h3>{exp.role}</h3>
                    <div className="abt-exp-company">{exp.company}</div>
                    <p>{exp.description}</p>

                    {(exp.highlights || []).length > 0 && (
                      <div className="abt-exp-highlights">
                        {exp.highlights.map((h) => (
                          <span key={h} className="abt-exp-chip">
                            <CheckCircle2 size={13} />
                            {h}
                          </span>
                        ))}
                      </div>
                    )}

                    <span className="abt-exp-watermark" aria-hidden="true">
                      0{idx + 1}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* BOTTOM CTA */}
        <section className="abt-cta-section">
          <div className="container">
            <div className="archive-cta-band" style={{ marginTop: 0 }}>
              <div>
                <p className="section-kicker">{aboutPage.ctaEyebrow || "Let's Work Together"}</p>
                <h2>
                  {aboutPage.ctaTitle ||
                    'Looking for a developer who cares about both design and engineering?'}
                </h2>
                <p>
                  {aboutPage.ctaSubtitle ||
                    'Whether you need a custom WordPress build, a Shopify store, or a full-stack React web app, let us discuss your project.'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/portfolio" className="btn btn-ghost">
                  <span>View Portfolio</span>
                </Link>
                <a href="/#contact" className="btn btn-primary">
                  <span>Start a Conversation</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer profile={profile} />
      <CustomCursor />
    </div>
  );
}
