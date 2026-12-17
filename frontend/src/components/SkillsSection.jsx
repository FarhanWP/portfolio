import { useMemo, useRef, useState } from 'react';
import { useGsapContext } from '../hooks/useGsapContext.js';

export function SkillsSection({ skills = [] }) {
  const rootRef = useRef(null);
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = new Set(skills.map((s) => s.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [skills]);

  const visibleSkills = useMemo(() => {
    if (category === 'All') return skills;
    return skills.filter((s) => s.category === category);
  }, [skills, category]);

  useGsapContext(
    rootRef,
    (gsap) => {
      gsap.from('.skills-accent-line', {
        scaleX: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.skill-card', {
        y: 28,
        scale: 0.97,
        opacity: 0,
        duration: 0.58,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.skill-bar__fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.utils.toArray('.skill-pct-num').forEach((el) => {
        const targetVal = Number(el.dataset.target || 90);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 1.0,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}%`;
          },
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 75%',
            once: true,
          },
        });
      });
    },
    [category, visibleSkills.length]
  );

  return (
    <section id="skills" ref={rootRef} className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">Skills & Stack</p>
            <h2 className="section-title">Technologies I Work With.</h2>
            <div className="section-title-accent skills-accent-line" />
          </div>

          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {visibleSkills.map((skill, idx) => {
            const isWide = category === 'All' && idx < 2;
            return (
              <div key={skill.id} className={`skill-card ${isWide ? 'skill-card--wide' : ''}`}>
                <div className="skill-card__top">
                  <span className="skill-card__cat">{skill.category}</span>
                  <span className="skill-card__pct skill-pct-num" data-target={skill.level}>
                    {skill.level}%
                  </span>
                </div>
                <h3 style={{ fontSize: '1.14rem', fontWeight: 700, color: 'var(--text-navy)' }}>{skill.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                  {skill.summary}
                </p>
                <div className="skill-bar">
                  <div className="skill-bar__fill" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
