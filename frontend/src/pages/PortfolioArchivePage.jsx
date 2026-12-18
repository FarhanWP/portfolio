import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Images,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { api } from '../services/api.js';
import { gsap, ScrollTrigger, useGsapContext } from '../hooks/useGsapContext.js';
import { Navbar } from '../components/Navbar.jsx';
import { Footer } from '../components/Footer.jsx';
import { CustomCursor } from '../components/CustomCursor.jsx';
import { getDisplayDomain, getProjectImages } from '../utils/projectHelpers.js';

function ArchiveProjectCard({ project, index, isSpotlight, cardLabel }) {
  const images = useMemo(() => getProjectImages(project), [project]);
  const [activeSlide, setActiveSlide] = useState(0);
  const currentImg = images[activeSlide] || '/uploads/cover-pulsegrid.svg';
  const domain = getDisplayDomain(project.liveUrl);

  return (
    <article
      className={`archive-card archive-card-anim ${isSpotlight ? 'archive-card--spotlight' : ''}`}
      data-cursor="EXPLORE"
    >
      <div className="archive-card__stage">
        <div className="archive-browser-chrome">
          <div className="archive-browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="archive-browser-url">{domain}</span>
          {images.length > 1 && (
            <span className="archive-browser-count">
              <Images size={12} />
              {activeSlide + 1} / {images.length}
            </span>
          )}
        </div>

        <Link to={`/portfolio/${project.slug}`} className="archive-card__image-wrap">
          <img src={currentImg} alt={project.imageCaption || project.title} loading="lazy" />
        </Link>

        {images.length > 1 && (
          <div className="archive-card__thumbs" role="group" aria-label={`Preview screens for ${project.title}`}>
            {images.map((imgUrl, idx) => (
              <button
                key={imgUrl}
                type="button"
                className={`archive-card__thumb ${activeSlide === idx ? 'is-active' : ''}`}
                onClick={() => setActiveSlide(idx)}
                aria-label={`View screen ${idx + 1} of ${project.title}`}
              >
                <img src={imgUrl} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="archive-card__body">
        <div className="archive-card__meta">
          <span className="archive-card__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="archive-card__cat">{project.category}</span>
          <span className="archive-card__client">
            {project.clientLabel || cardLabel || 'Client Project'}
          </span>
        </div>

        <h2 className="archive-card__title">
          <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
        </h2>

        <p className="archive-card__summary">{project.tagline || project.summary}</p>

        {isSpotlight && (project.impactMetrics || []).length > 0 && (
          <ul className="archive-card__highlights">
            {project.impactMetrics.slice(0, 3).map((metric) => (
              <li key={metric}>
                <CheckCircle2 size={14} />
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="archive-card__tags">
          {(project.techStack || []).slice(0, isSpotlight ? 6 : 4).map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
          {(project.techStack || []).length > (isSpotlight ? 6 : 4) && (
            <span className="tech-tag tech-tag--more">
              +{project.techStack.length - (isSpotlight ? 6 : 4)}
            </span>
          )}
        </div>

        <div className="archive-card__actions">
          <Link to={`/portfolio/${project.slug}`} className="btn btn-primary btn-sm">
            <span>Case Study</span>
            <ArrowRight size={14} />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <span>Live Site</span>
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function PortfolioArchivePage() {
  const pageRef = useRef(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    api
      .getPortfolio()
      .then((payload) => {
        if (active) setData(payload);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load portfolio data.');
      });
    return () => {
      active = false;
    };
  }, []);

  const projects = data?.projects || [];
  const portfolioPage = data?.portfolioPage || {};
  const profile = data?.profile || null;

  const categoryCounts = useMemo(() => {
    const counts = new Map();
    projects.forEach((p) => {
      if (p.category) {
        counts.set(p.category, (counts.get(p.category) || 0) + 1);
      }
    });
    return [
      { name: 'All', count: projects.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [projects]);

  const totalScreenshots = useMemo(
    () => projects.reduce((sum, p) => sum + Math.max(getProjectImages(p).length, 1), 0),
    [projects]
  );

  const uniqueTechCount = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => (p.techStack || []).forEach((t) => set.add(t)));
    return set.size;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.category,
        project.tagline,
        project.summary,
        ...(project.techStack || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, activeCategory, searchQuery]);

  useGsapContext(
    pageRef,
    (g) => {
      if (!data) return;
      g.from('.archive-hero-anim', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
      g.from('.archive-card-anim', {
        y: 34,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      ScrollTrigger.refresh();
    },
    [Boolean(data), activeCategory, filteredProjects.length]
  );

  if (error) {
    return (
      <div className="container" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <div className="admin-card" style={{ maxWidth: 480, textAlign: 'center' }}>
          <h2 style={{ color: 'var(--text-navy)', marginBottom: 8 }}>Portfolio Unavailable</h2>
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
        <span>Loading Portfolio Archive...</span>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="portfolio-page archive-page">
      <Navbar profile={profile} />

      <main>
        <section className="archive-hero">
          <div className="container">
            <nav className="services-breadcrumb archive-hero-anim" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Portfolio</span>
            </nav>

            <div className="archive-hero__grid">
              <div className="archive-hero__copy">
                <span className="services-hero__pill archive-hero-anim">
                  <Sparkles size={14} />
                  {portfolioPage.eyebrow || 'Selected Client Work'}
                </span>
                <h1 className="archive-hero__title archive-hero-anim">
                  {portfolioPage.headline || 'Production websites, storefronts & custom web apps.'}
                </h1>
                <p className="archive-hero__sub archive-hero-anim">
                  {portfolioPage.subheading ||
                    'Browse multi-screen previews, architecture breakdowns, technical stacks, and measured outcomes across recent client engagements.'}
                </p>
              </div>

              <aside className="archive-ledger archive-hero-anim" aria-label="Portfolio overview metrics">
                <div className="archive-ledger__row">
                  <span>Published Projects</span>
                  <strong>{projects.length}</strong>
                </div>
                <div className="archive-ledger__row">
                  <span>Service Tracks</span>
                  <strong>{Math.max(categoryCounts.length - 1, 1)}</strong>
                </div>
                <div className="archive-ledger__row">
                  <span>Multi-Screen Previews</span>
                  <strong>{totalScreenshots}</strong>
                </div>
                <div className="archive-ledger__row">
                  <span>Technologies Used</span>
                  <strong>{uniqueTechCount}+</strong>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="archive-controls">
          <div className="container archive-controls__inner">
            <div className="archive-filters" role="tablist" aria-label="Filter projects by category">
              {categoryCounts.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.name}
                  className={`archive-filter-btn ${activeCategory === cat.name ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat.name)}
                >
                  <span>{cat.name}</span>
                  <span className="archive-filter-count">{cat.count}</span>
                </button>
              ))}
            </div>

            <div className="archive-search">
              <Search size={16} className="archive-search__icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project, stack, or industry..."
                aria-label="Search portfolio projects"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="archive-search__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="archive-list-section">
          <div className="container">
            {filteredProjects.length === 0 ? (
              <div className="admin-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
                <Layers size={28} style={{ color: 'var(--brand-blue)', margin: '0 auto 0.75rem' }} />
                <h3 style={{ color: 'var(--text-navy)', marginBottom: 6 }}>No matching projects found</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Try clearing your search filter or switching back to all categories.
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="archive-grid">
                {filteredProjects.map((project, index) => (
                  <ArchiveProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    isSpotlight={activeCategory === 'All' && !searchQuery.trim() && index === 0}
                    cardLabel={portfolioPage.cardLabel}
                  />
                ))}
              </div>
            )}

            <div className="archive-cta-band">
              <div>
                <p className="section-kicker">{portfolioPage.ctaEyebrow || 'Start a Project'}</p>
                <h2>{portfolioPage.ctaTitle || 'Have a website, online store, or web app in mind?'}</h2>
                <p>
                  {portfolioPage.ctaSubtitle ||
                    'From pixel-accurate WordPress & Shopify builds to full-stack React applications—let us build it cleanly.'}
                </p>
              </div>
              <a href={portfolioPage.ctaButtonUrl || '/#contact'} className="btn btn-primary">
                <span>{portfolioPage.ctaButtonText || 'Discuss Your Project'}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer profile={profile} />
      <CustomCursor />
    </div>
  );
}
