import { useRef } from 'react';
import { ScrollTrigger, useGsapContext } from '../hooks/useGsapContext.js';

const PLATFORM_NAMES = [
  'Laravel',
  'WordPress',
  'React',
  'Next.js',
  'Node.js',
  'Shopify',
  'WooCommerce',
  'PHP',
  'MongoDB',
  'PostgreSQL',
  'GSAP',
  'Three.js',
];

export function MarqueeBanner({ items = [] }) {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  const safeItems = Array.from(new Set([...items, ...PLATFORM_NAMES]));

  useGsapContext(
    rootRef,
    (gsap) => {
      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });
      tweenRef.current = tween;

      // Velocity-reactive marquee speed boost on scroll
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const boost = Math.min(4.2, 1 + velocity / 600);
          gsap.to(tween, {
            timeScale: boost,
            duration: 0.25,
            overwrite: true,
            onComplete: () => {
              gsap.to(tween, { timeScale: 1, duration: 0.8, ease: 'power2.out' });
            },
          });
        },
      });
    },
    [safeItems.join('|')]
  );

  return (
    <div
      ref={rootRef}
      className="marquee-band"
      onMouseEnter={() => tweenRef.current?.timeScale(0.25)}
      onMouseLeave={() => tweenRef.current?.timeScale(1)}
    >
      <div ref={trackRef} className="marquee-track">
        {[...safeItems, ...safeItems].map((item, index) => (
          <div key={`${item}-${index}`} className="marquee-item">
            <span>{item}</span>
            <span className="marquee-dot">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
