import { useEffect, useRef, useState } from 'react';
import { useGsapContext } from '../hooks/useGsapContext.js';

export function Preloader({ onDone }) {
  const rootRef = useRef(null);
  const portraitRef = useRef(null);
  const glowRef = useRef(null);
  const ringRef = useRef(null);
  const nameRef = useRef(null);
  const barRef = useRef(null);
  const onDoneRef = useRef(onDone);
  const [percent, setPercent] = useState(0);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timeout = window.setTimeout(() => onDoneRef.current?.(), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useGsapContext(
    rootRef,
    (gsap) => {
      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => onDoneRef.current?.(),
      });

      gsap.to(glowRef.current, {
        opacity: 1,
        scale: 1.18,
        duration: 0.75,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.72,
      });

      gsap.to(ringRef.current, {
        rotation: 360,
        duration: 2.6,
        repeat: -1,
        ease: 'none',
        delay: 1.08,
      });

      tl.fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.45 },
        { opacity: 0.8, scale: 1, duration: 0.7, ease: 'power2.out' },
        0
      )
        .fromTo(
          ringRef.current,
          { opacity: 0, scale: 0.62, rotation: -42 },
          { opacity: 1, scale: 1, rotation: 0, duration: 1.05, ease: 'power3.out' },
          0.02
        )
        .fromTo(
          portraitRef.current,
          {
            y: 145,
            opacity: 0,
            scale: 0.82,
            clipPath: 'inset(40% 0 0 round 50% 50% 22px 22px)',
            filter: 'brightness(0.7) drop-shadow(0 0 0 rgba(130, 147, 255, 0))',
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0 0 round 48% 48% 22px 22px)',
            filter: 'brightness(1.08) drop-shadow(0 0 16px rgba(169, 181, 255, 0.9)) drop-shadow(0 0 48px rgba(91, 112, 255, 0.78))',
            duration: 1.45,
            ease: 'power3.out',
          },
          0.06
        )
        .fromTo(
          nameRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
          0.72
        )
        .to(counter, {
          value: 100,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => setPercent(Math.round(counter.value)),
        }, 0)
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 2,
            ease: 'power2.out',
          },
          0
        )
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.65,
          ease: 'power4.inOut',
          delay: 0.08,
        });
    },
    []
  );

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div className="preloader__top">
        <span>FARHAN DEV / DIGITAL STUDIO</span>
        <span>CREATIVE DEVELOPER · PAKISTAN</span>
      </div>
      <div className="preloader__center">
        <div className="preloader__visual">
          <div ref={glowRef} className="preloader__glow" />
          <div ref={ringRef} className="preloader__ring" />
          <img
            ref={portraitRef}
            className="preloader__portrait"
            src="/uploads/farhan-profile.jpg"
            alt=""
          />
        </div>
        <div ref={nameRef} className="preloader__name">Farhan <span>Dev</span></div>
        <div className="preloader__caption">Full Stack Developer</div>
        <div className="preloader__bar-wrap">
          <div ref={barRef} className="preloader__bar-fill" />
        </div>
      </div>
      <div className="preloader__bottom">
        <span>PORTFOLIO / 2026</span>
        <span className="preloader__count">{String(percent).padStart(3, '0')}%</span>
      </div>
    </div>
  );
}
