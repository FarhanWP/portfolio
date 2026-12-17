import { useRef } from 'react';
import { useGsapContext } from '../hooks/useGsapContext.js';

export function ExperienceTimeline({ experiences = [] }) {
  const rootRef = useRef(null);
  const progressRef = useRef(null);

  useGsapContext(
    rootRef,
    (gsap) => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-wrap',
            start: 'top 74%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        });
      }

      gsap.from('.exp-accent-line', {
        scaleX: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.timeline-dot', {
        scale: 0,
        duration: 0.5,
        stagger: 0.16,
        ease: 'back.out(2.2)',
        scrollTrigger: {
          trigger: '.timeline-wrap',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.timeline-item', {
        x: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline-wrap',
          start: 'top 78%',
          once: true,
        },
      });
    },
    [experiences.length]
  );

  return (
    <section id="experience" ref={rootRef} className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">Career Journey</p>
            <h2 className="section-title">Work Experience Since 2021.</h2>
            <div className="section-title-accent exp-accent-line" />
          </div>
          <p className="section-desc">
            A clear look at my professional background, roles, and real results delivered for teams and clients.
          </p>
        </div>

        <div className="timeline-wrap">
          <div className="timeline-rail">
            <div ref={progressRef} className="timeline-rail__progress" />
          </div>

          {experiences.map((exp) => (
            <article key={exp.id} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-meta">
                <span className="timeline-period">{exp.period}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {exp.location}
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-navy)' }}>
                {exp.role}{' '}
                <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                  — {exp.company}
                </span>
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.55rem', fontSize: '0.96rem' }}>
                {exp.description}
              </p>

              {(exp.highlights || []).length > 0 && (
                <ul className="timeline-highlights">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
