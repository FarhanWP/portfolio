import { useRef } from 'react';
import {
  SiLaravel,
  SiWordpress,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiShopify,
  SiWoocommerce,
  SiPhp,
  SiMongodb,
  SiPostgresql,
  SiGsap,
  SiThreedotjs,
} from 'react-icons/si';
import { useGsapContext } from '../hooks/useGsapContext.js';

const PLATFORMS = [
  {
    name: 'Laravel',
    logo: SiLaravel,
    color: '#f05340',
    surface: '#fff0ed',
  },
  {
    name: 'WordPress',
    logo: SiWordpress,
    color: '#21759b',
    surface: '#eaf5fa',
  },
  {
    name: 'React',
    logo: SiReact,
    color: '#149eca',
    surface: '#e8f8fc',
  },
  {
    name: 'Next.js',
    logo: SiNextdotjs,
    color: '#171717',
    surface: '#ececec',
  },
  {
    name: 'Node.js',
    logo: SiNodedotjs,
    color: '#43853d',
    surface: '#eef7eb',
  },
  {
    name: 'Shopify',
    logo: SiShopify,
    color: '#6b9f1f',
    surface: '#f1f7e7',
  },
  {
    name: 'WooCommerce',
    logo: SiWoocommerce,
    color: '#96588a',
    surface: '#f7eef7',
  },
  {
    name: 'PHP',
    logo: SiPhp,
    color: '#596c9e',
    surface: '#eef0f8',
  },
  {
    name: 'MongoDB',
    logo: SiMongodb,
    color: '#438d4b',
    surface: '#edf7ee',
  },
  {
    name: 'PostgreSQL',
    logo: SiPostgresql,
    color: '#336791',
    surface: '#edf3f8',
  },
  {
    name: 'GSAP',
    logo: SiGsap,
    color: '#75a928',
    surface: '#f2f7e9',
  },
  {
    name: 'Three.js',
    logo: SiThreedotjs,
    color: '#111827',
    surface: '#eceef2',
  },
];

export function PlatformShowcase() {
  const rootRef = useRef(null);

  useGsapContext(
    rootRef,
    (gsap) => {
      gsap.from('.platform-card', {
        y: 34,
        rotateX: 14,
        transformPerspective: 900,
        opacity: 0,
        duration: 0.62,
        stagger: 0.055,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    []
  );

  return (
    <section
      id="platforms"
      ref={rootRef}
      className="platform-stack"
      aria-labelledby="platform-stack-title"
    >
      <div className="container">
        <h2 id="platform-stack-title" className="platform-stack__title">
          Platforms & technologies <span>I work with</span>
        </h2>
        <div className="platform-stack__grid">
          {PLATFORMS.map((platform) => {
            const Logo = platform.logo;
            return (
              <article
                key={platform.name}
                className="platform-card"
                aria-label={platform.name}
                style={{
                  '--platform-color': platform.color,
                  '--platform-surface': platform.surface,
                }}
              >
                <span className="platform-card__mark" aria-hidden="true">
                  <Logo className="platform-card__logo" focusable="false" />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
