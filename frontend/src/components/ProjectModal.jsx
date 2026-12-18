import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import { gsap } from '../hooks/useGsapContext.js';
import { getProjectImages } from '../utils/projectHelpers.js';

export function ProjectModal({ project, onClose }) {
  const cardRef = useRef(null);
  const images = useMemo(() => getProjectImages(project), [project]);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 20, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out' }
      );
    }

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;
  const activeImage = images[activeSlide] || project.coverImage || '/uploads/cover-pulsegrid.svg';

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div ref={cardRef} className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: '1.25rem' }}>
          <div>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-blue)', textTransform: 'uppercase' }}>
              {project.category} · {project.clientLabel || 'Client Project'} · {project.year}
            </p>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-navy)', marginTop: 4 }}>
              {project.title}
            </h3>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: images.length > 1 ? '0.65rem' : '1.35rem', border: '1px solid var(--border-subtle)' }}>
          <img
            src={activeImage}
            alt={project.imageCaption || project.title}
            style={{ width: '100%', maxHeight: 330, objectFit: 'cover' }}
          />
        </div>

        {images.length > 1 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {images.map((imgUrl, idx) => (
              <button
                key={imgUrl}
                type="button"
                onClick={() => setActiveSlide(idx)}
                style={{
                  padding: 0,
                  borderRadius: 10,
                  overflow: 'hidden',
                  border: activeSlide === idx ? '2px solid var(--brand-blue)' : '1px solid var(--border-subtle)',
                  opacity: activeSlide === idx ? 1 : 0.72,
                  cursor: 'pointer',
                  background: 'var(--bg-soft)',
                }}
              >
                <img src={imgUrl} alt="" style={{ width: '100%', height: 54, objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        )}

        <p style={{ color: 'var(--text-primary)', fontSize: '1.02rem', marginBottom: '1rem' }}>
          {project.summary || project.tagline}
        </p>

        {(project.solution || project.architecture) && (
          <div style={{ background: 'var(--bg-soft)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '1rem', marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--brand-blue)', textTransform: 'uppercase', marginBottom: 4 }}>
              Solution & Architecture
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{project.solution || project.architecture}</p>
          </div>
        )}

        {(project.impactMetrics || []).length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '1.2rem' }}>
            {project.impactMetrics.map((metric) => (
              <span
                key={metric}
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  padding: '0.4rem 0.85rem',
                  borderRadius: 99,
                  background: 'var(--bg-tint)',
                  border: '1px solid var(--brand-blue-border)',
                  color: 'var(--brand-blue)',
                }}
              >
                {metric}
              </span>
            ))}
          </div>
        )}

        <div className="tag-row" style={{ marginBottom: '1.5rem' }}>
          {(project.techStack || []).map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {project.slug && (
            <Link to={`/portfolio/${project.slug}`} className="btn btn-primary" onClick={onClose}>
              <span>Full Case Study</span>
              <ArrowRight size={15} />
            </Link>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <span>Live Preview</span>
              <ExternalLink size={15} />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Github size={15} />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
