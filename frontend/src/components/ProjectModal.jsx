import { useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { gsap } from '../hooks/useGsapContext.js';

export function ProjectModal({ project, onClose }) {
  const cardRef = useRef(null);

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

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div ref={cardRef} className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: '1.25rem' }}>
          <div>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-blue)', textTransform: 'uppercase' }}>
              {project.category} · {project.year}
            </p>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-navy)', marginTop: 4 }}>
              {project.title}
            </h3>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1.35rem', border: '1px solid var(--border-subtle)' }}>
          <img
            src={project.coverImage || '/uploads/cover-pulsegrid.svg'}
            alt={project.title}
            style={{ width: '100%', maxHeight: 330, objectFit: 'cover' }}
          />
        </div>

        <p style={{ color: 'var(--text-primary)', fontSize: '1.02rem', marginBottom: '1rem' }}>
          {project.summary || project.tagline}
        </p>

        {project.architecture && (
          <div style={{ background: 'var(--bg-soft)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '1rem', marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--brand-blue)', textTransform: 'uppercase', marginBottom: 4 }}>
              Architecture & Implementation
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{project.architecture}</p>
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
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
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
