import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { api } from '../services/api.js';
import { Navbar } from '../components/Navbar.jsx';
import { Footer } from '../components/Footer.jsx';
import { CustomCursor } from '../components/CustomCursor.jsx';
import { getDisplayDomain, getProjectImages } from '../utils/projectHelpers.js';

export function CaseStudyPage() {
  const { slug } = useParams();
  const [payload, setPayload] = useState(null);
  const [error, setError] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveSlide(0);
    setLightboxOpen(false);
    setError('');
    setPayload(null);

    let active = true;
    api
      .getProjectBySlug(slug)
      .then((res) => {
        if (active) setPayload(res);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Project not found.');
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const project = payload?.project || null;
  const images = useMemo(() => getProjectImages(project), [project]);

  useEffect(() => {
    if (!images.length) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && lightboxOpen) setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveSlide((prev) => (prev + 1) % images.length);
      if (e.key === 'ArrowLeft') setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [images.length, lightboxOpen]);

  if (error) {
    return (
      <div className="portfolio-page">
        <Navbar profile={null} />
        <div className="container" style={{ minHeight: '75vh', display: 'grid', placeItems: 'center', paddingTop: 90 }}>
          <div className="admin-card" style={{ maxWidth: 480, textAlign: 'center' }}>
            <h2 style={{ color: 'var(--text-navy)', marginBottom: 8 }}>Case Study Not Found</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>{error}</p>
            <Link to="/portfolio" className="btn btn-primary btn-sm">
              <ArrowLeft size={14} />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </div>
        <Footer profile={null} />
      </div>
    );
  }

  if (!payload || !project) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: 'var(--text-secondary)' }}>
        <span>Loading Case Study...</span>
      </div>
    );
  }

  const { prevProject, nextProject, relatedProjects = [], portfolioPage = {}, profile } = payload;
  const domain = getDisplayDomain(project.liveUrl);
  const currentImg = images[activeSlide] || project.coverImage || '/uploads/cover-pulsegrid.svg';

  return (
    <div className="portfolio-page case-study-page">
      <Navbar profile={profile} />

      <main>
        <section className="case-hero">
          <div className="container">
            <nav className="services-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/portfolio">Portfolio</Link>
              <span>/</span>
              <span>{project.title}</span>
            </nav>

            <div className="case-hero__meta">
              <span className="services-hero__pill">{project.category}</span>
              <span className="case-hero__chip">{project.clientLabel || 'Client Project'}</span>
              {project.year && <span className="case-hero__chip">{project.year}</span>}
            </div>

            <div className="case-hero__header">
              <div>
                <h1 className="case-hero__title">{project.title}</h1>
                <p className="case-hero__tagline">{project.tagline}</p>
              </div>

              <div className="case-hero__actions">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                    <span>Visit Live Website</span>
                    <ExternalLink size={15} />
                  </a>
                )}
                <a href="/#contact" className="btn btn-ghost">
                  <span>{portfolioPage.caseStudyCtaButton || 'Build Similar Project'}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="case-gallery">
              <div className="case-gallery__stage">
                <div className="archive-browser-chrome">
                  <div className="archive-browser-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="archive-browser-url">{domain}</span>
                  <button
                    type="button"
                    className="case-gallery__zoom-btn"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full screen preview"
                  >
                    <Maximize2 size={13} />
                    <span>Expand</span>
                  </button>
                </div>

                <div className="case-gallery__viewport">
                  <img src={currentImg} alt={project.imageCaption || project.title} />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="case-gallery__arrow case-gallery__arrow--prev"
                        onClick={() => setActiveSlide((prev) => (prev - 1 + images.length) % images.length)}
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="case-gallery__arrow case-gallery__arrow--next"
                        onClick={() => setActiveSlide((prev) => (prev + 1) % images.length)}
                        aria-label="Next image"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </div>

                <div className="case-gallery__caption-bar">
                  <span>{project.imageCaption || project.title}</span>
                  <span>
                    {activeSlide + 1} / {Math.max(images.length, 1)}
                  </span>
                </div>
              </div>

              {images.length > 1 && (
                <div className="case-gallery__strip">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      className={`case-gallery__thumb ${activeSlide === idx ? 'is-active' : ''}`}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Select screenshot ${idx + 1}`}
                    >
                      <img src={imgUrl} alt={`${project.title} screen ${idx + 1}`} loading="lazy" />
                      <span>0{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="case-body">
          <div className="container case-body__grid">
            <div className="case-narrative">
              <article className="case-block">
                <span className="case-block__num">01 / Overview</span>
                <h2>Project Overview</h2>
                <p>{project.summary || project.tagline}</p>
              </article>

              {project.challenge && (
                <article className="case-block">
                  <span className="case-block__num">02 / Challenge</span>
                  <h2>The Challenge</h2>
                  <p>{project.challenge}</p>
                </article>
              )}

              {(project.solution || project.architecture) && (
                <article className="case-block">
                  <span className="case-block__num">03 / Solution</span>
                  <h2>The Solution</h2>
                  <p>{project.solution || project.architecture}</p>
                </article>
              )}

              {(project.impactMetrics || []).length > 0 && (
                <article className="case-block">
                  <span className="case-block__num">04 / Outcomes</span>
                  <h2>Measured Outcomes</h2>
                  <ul className="case-outcomes-list">
                    {project.impactMetrics.map((outcome) => (
                      <li key={outcome}>
                        <CheckCircle2 size={17} />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>

            <aside className="case-sidebar">
              <div className="case-spec-card">
                <h3>Project Specifications</h3>
                <dl className="case-spec-list">
                  <div>
                    <dt>Category</dt>
                    <dd>{project.category}</dd>
                  </div>
                  <div>
                    <dt>Engagement</dt>
                    <dd>{project.clientLabel || 'Client Project'}</dd>
                  </div>
                  {project.year && (
                    <div>
                      <dt>Year</dt>
                      <dd>{project.year}</dd>
                    </div>
                  )}
                  {project.liveUrl && (
                    <div>
                      <dt>Live Domain</dt>
                      <dd>
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          {domain}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="case-spec-card__stack">
                  <h4>Technology Stack</h4>
                  <div className="tag-row">
                    {(project.techStack || []).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="case-spec-card__actions">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%' }}>
                      <span>Visit Live Website</span>
                      <ExternalLink size={15} />
                    </a>
                  )}
                  <a href="/#contact" className="btn btn-ghost" style={{ width: '100%' }}>
                    <span>{portfolioPage.caseStudyCtaButton || 'Build Similar Project'}</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="case-pager">
          <div className="container">
            <div className="case-pager__grid">
              {prevProject ? (
                <Link to={`/portfolio/${prevProject.slug}`} className="case-pager__card">
                  <span>
                    <ArrowLeft size={14} /> Previous Case Study
                  </span>
                  <strong>{prevProject.title}</strong>
                  <em>{prevProject.category}</em>
                </Link>
              ) : (
                <Link to="/portfolio" className="case-pager__card">
                  <span>
                    <ArrowLeft size={14} /> Portfolio Index
                  </span>
                  <strong>View All Projects</strong>
                  <em>Browse complete archive</em>
                </Link>
              )}

              {nextProject ? (
                <Link to={`/portfolio/${nextProject.slug}`} className="case-pager__card case-pager__card--next">
                  <span>
                    Next Case Study <ArrowRight size={14} />
                  </span>
                  <strong>{nextProject.title}</strong>
                  <em>{nextProject.category}</em>
                </Link>
              ) : (
                <Link to="/portfolio" className="case-pager__card case-pager__card--next">
                  <span>
                    All Work <ArrowRight size={14} />
                  </span>
                  <strong>Explore Full Archive</strong>
                  <em>See every category</em>
                </Link>
              )}
            </div>

            {relatedProjects.length > 0 && (
              <div className="case-related">
                <div className="case-related__header">
                  <h3>More in {project.category}</h3>
                  <Link to="/portfolio" className="nav-link">
                    All Projects <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="case-related__grid">
                  {relatedProjects.map((rel) => (
                    <Link key={rel.id} to={`/portfolio/${rel.slug}`} className="case-related__card">
                      <img src={rel.coverImage} alt={rel.title} loading="lazy" />
                      <div>
                        <span>{rel.category}</span>
                        <h4>{rel.title}</h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="archive-cta-band" style={{ marginTop: '3rem' }}>
              <div>
                <p className="section-kicker">Let&apos;s Collaborate</p>
                <h2>{portfolioPage.caseStudyCtaTitle || 'Want something similar built for your business?'}</h2>
                <p>
                  {portfolioPage.ctaSubtitle ||
                    'Share your goals and timeline and we will scope a clean, scalable solution.'}
                </p>
              </div>
              <a href="/#contact" className="btn btn-primary">
                <span>{portfolioPage.caseStudyCtaButton || 'Build Similar Project'}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {lightboxOpen && (
        <div className="modal-backdrop" onClick={() => setLightboxOpen(false)} role="dialog" aria-modal="true">
          <div className="case-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="btn btn-ghost btn-sm case-lightbox__close"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
            >
              <X size={16} />
            </button>
            <img src={currentImg} alt={project.imageCaption || project.title} />
          </div>
        </div>
      )}

      <Footer profile={profile} />
      <CustomCursor />
    </div>
  );
}
