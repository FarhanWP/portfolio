import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Code2,
  Globe2,
  LayoutDashboard,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { api } from '../services/api.js';
import { gsap, ScrollTrigger, useGsapContext } from '../hooks/useGsapContext.js';
import { Navbar } from '../components/Navbar.jsx';
import { Footer } from '../components/Footer.jsx';
import { CustomCursor } from '../components/CustomCursor.jsx';

const services = [
  {
    id: 'wordpress-development',
    icon: Globe2,
    category: 'CMS & Publishing',
    title: 'WordPress Development',
    description:
      'Custom themes, clean Gutenberg blocks, speed optimization, and secure business websites built to last.',
    tech: ['WordPress', 'PHP', 'Gutenberg', 'ACF', 'Elementor'],
    deliverables: [
      'Custom theme & editable page architecture',
      'Gutenberg block patterns for easy editing',
      'Core Web Vitals & caching optimization',
      'Technical SEO & schema markup',
    ],
    timeline: '1–3 weeks typical',
  },
  {
    id: 'shopify-stores',
    icon: ShoppingBag,
    category: 'E-Commerce',
    title: 'Shopify Stores',
    description:
      'Conversion-focused Shopify storefronts, theme customization, product architecture, and checkout readiness.',
    tech: ['Shopify', 'Liquid', 'JavaScript', 'Tailwind CSS', 'Storefront API'],
    deliverables: [
      'Custom Shopify theme architecture',
      'Mobile-first product & cart experience',
      'Collection structure & metafields',
      'Payment, shipping & analytics setup',
    ],
    timeline: '2–4 weeks typical',
  },
  {
    id: 'custom-html-websites',
    icon: LayoutDashboard,
    category: 'Static & Landing Pages',
    title: 'Custom HTML Websites',
    description:
      'Hand-crafted semantic HTML, CSS, and JavaScript websites with near-instant load times and zero unnecessary overhead.',
    tech: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript', 'Cloudflare'],
    deliverables: [
      'Semantic HTML5 & accessible markup',
      'Responsive CSS architecture',
      'Lightweight JavaScript interactions',
      'Static hosting deployment ready',
    ],
    timeline: '5–10 days typical',
  },
  {
    id: 'react-web-applications',
    icon: Code2,
    category: 'Modern Web Apps',
    title: 'React Web Applications',
    description:
      'Interactive React applications, SaaS frontends, dashboards, and custom platforms built for real business workflows.',
    tech: ['React', 'JavaScript', 'Vite', 'Node.js', 'REST APIs'],
    deliverables: [
      'Reusable React component architecture',
      'Authentication & API integration',
      'Dynamic dashboards & CMS panels',
      'Route-based SEO and performance setup',
    ],
    timeline: '2–6 weeks typical',
  },
];

const processSteps = [
  {
    step: 'STEP 01',
    title: 'Discovery & Scope',
    description: 'We align on business goals, content structure, and technical requirements.',
  },
  {
    step: 'STEP 02',
    title: 'Architecture & UI',
    description: 'Wireframes and component systems designed for clarity and mobile speed.',
  },
  {
    step: 'STEP 03',
    title: 'Build & Integrate',
    description: 'Clean implementation, CMS/store setup, and form or API integrations.',
  },
  {
    step: 'STEP 04',
    title: 'QA & Launch',
    description: 'Cross-browser testing, SEO checks, and smooth production deployment.',
  },
];

export function ServicesPage() {
  const pageRef = useRef(null);
  const [profile, setProfile] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    api
      .getPortfolio()
      .then((data) => setProfile(data.profile))
      .catch(() => setProfile(null));
  }, []);

  const visibleServices =
    activeCategory === 'All'
      ? services
      : services.filter((s) => s.category === activeCategory);

  useGsapContext(
    pageRef,
    (g) => {
      g.from('.srv-hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      g.from('.srv-card-anim', {
        y: 30,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      ScrollTrigger.refresh();
    },
    [activeCategory]
  );

  return (
    <div ref={pageRef} className="portfolio-page services-page">
      <Navbar profile={profile} />

      <main>
        <section className="srv-hero">
          <div className="container">
            <nav className="services-breadcrumb srv-hero-anim" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Services</span>
            </nav>

            <div className="srv-hero__grid">
              <div>
                <span className="services-hero__pill srv-hero-anim">
                  <Wrench size={14} />
                  Services
                </span>
                <h1 className="srv-hero__title srv-hero-anim">
                  Focused web development across four core stacks.
                </h1>
                <p className="srv-hero__sub srv-hero-anim">
                  Choose the right foundation for your business — each service includes clean UI
                  implementation, technical SEO, and post-launch handover.
                </p>
              </div>

              <aside className="srv-index-card srv-hero-anim" aria-label="Service index">
                <div className="srv-index-card__head">Core Stacks</div>
                {services.map((srv, idx) => (
                  <a key={srv.id} href={`#${srv.id}`} className="srv-index-card__row">
                    <span>
                      <em>{String(idx + 1).padStart(2, '0')}</em>
                      {srv.title}
                    </span>
                    <small>{srv.timeline}</small>
                  </a>
                ))}
              </aside>
            </div>
          </div>
        </section>

        <section className="srv-controls">
          <div className="container srv-controls__inner">
            <div className="archive-filters" role="tablist" aria-label="Filter services by stack">
              {['All', ...services.map((s) => s.category)].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`archive-filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>

            <Link to="/portfolio" className="btn btn-ghost btn-sm">
              <span>See Client Work</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </section>

        <section className="srv-list-section">
          <div className="container">
            <div className="srv-grid">
              {visibleServices.map((service) => {
                const Icon = service.icon;
                const indexNum = services.findIndex((s) => s.id === service.id) + 1;

                return (
                  <article id={service.id} className="srv-card srv-card-anim" key={service.title}>
                    <div className="srv-card__top">
                      <div className="srv-card__identity">
                        <div className="srv-card__icon">
                          <Icon size={22} />
                        </div>
                        <div>
                          <span className="srv-card__cat">
                            {String(indexNum).padStart(2, '0')} · {service.category}
                          </span>
                          <h2>{service.title}</h2>
                        </div>
                      </div>

                      <span className="srv-card__timeline">
                        <Clock size={13} />
                        {service.timeline}
                      </span>
                    </div>

                    <p className="srv-card__desc">{service.description}</p>

                    <div className="srv-card__deliverables">
                      <h3>Key Deliverables</h3>
                      <ul>
                        {service.deliverables.map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={15} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="srv-card__bottom">
                      <div className="tag-row">
                        {service.tech.map((item) => (
                          <span key={item} className="tech-tag">
                            {item}
                          </span>
                        ))}
                      </div>

                      <a href="/#contact" className="btn btn-primary btn-sm srv-card__cta">
                        <span>Request a Quote</span>
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <section className="srv-process" aria-labelledby="delivery-process-heading">
              <div className="srv-process__header">
                <div>
                  <span className="section-kicker">Workflow</span>
                  <h2 id="delivery-process-heading">Delivery Process</h2>
                </div>
                <a href="/#contact" className="btn btn-primary btn-sm">
                  <span>Start a Project</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="srv-process__grid">
                {processSteps.map((item, idx) => (
                  <article className="srv-step" key={item.step}>
                    <div className="srv-step__bar">
                      <span className="srv-step__badge">{item.step}</span>
                      <span className="srv-step__num">0{idx + 1}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>

      <Footer profile={profile} />
      <CustomCursor />
    </div>
  );
}
