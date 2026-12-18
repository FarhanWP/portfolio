import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGsapContext } from '../hooks/useGsapContext.js';

export function ProjectsShowcase({ projects = [], onSelectProject }) {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      const featured = projects.filter((p) => p.featured !== false);
      return (featured.length > 0 ? featured : projects).slice(0, 6);
    }
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  useGsapContext(
    sectionRef,
    (g) => {
      g.from('.project-card-anim', {
        y: 48,
        rotateX: 8,
        transformPerspective: 1000,
        scale: 0.94,
        opacity: 0,
        duration: 0.75,
        stagger: 0.11,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 84%',
          once: true,
        },
      });

      const mm = g.matchMedia();
      mm.add('(min-width: 961px)', () => {
        g.to('.project-card-odd', {
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
        g.to('.project-card-even', {
          y: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });

      g.from('.projects-accent-line', {
        scaleX: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    [activeCategory, filteredProjects.length]
  );

  function handleCardMove(e) {
    if (window.matchMedia('(hover: none)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    gsap.to(card, {
      rotateX: rx,
      rotateY: ry,
      transformPerspective: 1100,
      duration: 0.3,
      ease: 'power2.out',
    });
  }

  function handleCardLeave(e) {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power3.out',
    });
  }

  return (
    <section id="projects" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">Portfolio</p>
            <h2 className="section-title">Featured Projects & Case Studies.</h2>
            <div className="section-title-accent projects-accent-line" />
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="admin-card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            No published projects in this category yet.
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project, index) => {
              const isFeatured = activeCategory === 'All' && index === 0 && filteredProjects.length > 1;
              const parityClass = isFeatured
                ? 'project-card--featured'
                : index % 2 === 0
                  ? 'project-card-odd'
                  : 'project-card-even';

              return (
                <article
                  key={project.id}
                  className={`project-card project-card-anim ${parityClass}`}
                  data-cursor="VIEW"
                  onClick={() => onSelectProject(project)}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                >
                  <div className="project-card__media">
                    <img
                      src={project.coverImage || '/uploads/cover-pulsegrid.svg'}
                      alt={project.title}
                      loading="lazy"
                    />
                    <span className="project-card__year">
                      {isFeatured ? 'FEATURED' : String(index + 1).padStart(2, '0')} · {project.year}
                    </span>
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__cat">{project.category}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <h3 className="project-card__title">{project.title}</h3>
                      <ArrowUpRight size={19} style={{ color: 'var(--brand-blue)', flexShrink: 0 }} />
                    </div>
                    <p className="project-card__tagline">{project.tagline}</p>

                    {isFeatured && project.summary && (
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {project.summary}
                      </p>
                    )}

                    <div className="tag-row">
                      {(project.techStack || []).slice(0, 4).map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {projects.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
            <Link to="/portfolio" className="btn btn-primary">
              <span>Explore All {projects.length} Case Studies</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
