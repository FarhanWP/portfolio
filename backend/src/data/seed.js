import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';

export function createInitialSeed() {
  const passwordHash = bcrypt.hashSync(env.adminPassword, 10);

  return {
    admin: {
      id: 'admin-1',
      name: 'Muhammad Farhan',
      email: env.adminEmail,
      passwordHash,
      updatedAt: new Date().toISOString(),
    },
    profile: {
      brandName: 'Muhammad Farhan',
      name: 'Muhammad Farhan',
      monogram: 'MF',
      role: 'Full Stack Developer',
      workingSince: 'Working Since 2021',
      location: 'Pakistan · Available Worldwide',
      availabilityText: 'Open for New Projects & Full Stack Roles',
      isAvailable: true,
      heroEyebrow: "Hi, I'm Muhammad Farhan — Full Stack Developer",
      heroTitleLine1: 'I Build Fast, Clean',
      heroTitleLine2: 'Web Apps & Websites',
      heroTitleLine3: 'Built for Real Users.',
      heroSubtitle:
        'I am Muhammad Farhan, a Full Stack Developer building production websites and web apps since 2021. From interactive React frontends to solid Node.js backends and custom admin panels, I turn ideas into reliable products.',
      heroImage: '/uploads/farhan-profile.jpg',
      heroImageAlt: 'Muhammad Farhan — Full Stack Developer',
      aboutHeadline: 'Practical code, clean design, and websites that help your business grow.',
      aboutBio:
        "I'm Muhammad Farhan, a Full Stack Developer working professionally since 2021. Over the past few years I've worked with startups, small businesses, and agencies to build everything from e-commerce stores and booking portals to custom dashboards. My goal on every project is simple: keep the code clean, make the site fast, and deliver something easy for your customers to use.",
      yearsExperience: '5+ Years',
      projectsShipped: '35+ Projects',
      uptimeRecord: 'Since 2021',
      email: 'farhan@devstudio.io',
      githubUrl: 'https://github.com/farhan-dev',
      linkedinUrl: 'https://www.linkedin.com/in/farhantraderx/',
      twitterUrl: 'https://x.com/farhan_dev',
      resumeUrl: '#contact',
      marqueeItems: [
        'React & Next.js',
        'Node.js & Express',
        'Three.js 3D Experiences',
        'GSAP Scroll Animations',
        'E-Commerce Storefronts',
        'Custom Admin Panels',
      ],
    },
    portfolioPage: {
      eyebrow: 'Selected Client Work',
      headline: 'Production websites, storefronts & custom web apps.',
      subheading:
        'Browse multi-screen previews, architecture breakdowns, technical stacks, and measured outcomes across recent client engagements.',
      cardLabel: 'Client Project',
      ctaEyebrow: 'Start a Project',
      ctaTitle: 'Have a website, online store, or web app in mind?',
      ctaSubtitle:
        'From pixel-accurate WordPress & Shopify builds to full-stack React applications with custom admin panels—let us build it cleanly.',
      ctaButtonText: 'Discuss Your Project',
      ctaButtonUrl: '/#contact',
      caseStudyCtaTitle: 'Want something similar built for your business?',
      caseStudyCtaButton: 'Build Similar Project',
    },
    aboutPage: {
      eyebrow: 'About Muhammad Farhan',
      headline: 'Building fast, clean & reliable web experiences since 2021.',
      introLead:
        'I am Muhammad Farhan, a Full Stack & Senior CMS Developer from Pakistan helping startups, agencies, and growing businesses turn ideas into fast, maintainable websites and custom web applications.',
      storyParagraphs: [
        'My journey started in 2021 with a focus on clean semantic HTML, CSS, and WordPress fundamentals. Over the years, working on-site with engineering teams at ITSec, Voxtron, TechClone, and now Sybrid Private Limited (A Lakson Group Company), I have shipped dozens of production websites—ranging from pixel-accurate Figma-to-Elementor and Avada builds to high-converting WooCommerce and Shopify storefronts.',
        'Beyond CMS platforms, I build full-stack React, Vite, and Node.js applications backed by structured databases and custom admin panels. Whether a client needs a marketing site their team can edit without touching code, an e-commerce store built for mobile speed, or a bespoke web portal, I focus on practical architecture, crisp UI, and dependable delivery.',
      ],
      quote:
        'Good software feels effortless to the user and stays easy to manage for the business behind it.',
      quickFacts: [
        { label: 'Based In', value: 'Pakistan · Available Worldwide' },
        { label: 'Current Role', value: 'Sr. CMS Developer @ Sybrid (Lakson Group)' },
        { label: 'Core Focus', value: 'WordPress, Shopify, React & Custom CMS' },
        { label: 'Experience', value: 'Working Professionally Since 2021' },
      ],
      principles: [
        {
          title: 'Design Fidelity Without Bloat',
          description:
            'Every Figma layout or custom concept is translated with clean spacing, responsive typography, and lightweight markup—no messy page-builder clutter.',
        },
        {
          title: 'Built for Real Business Outcomes',
          description:
            'From clear service navigation and validated quote forms to mobile-first checkout flows, every section is structured to convert visitors into leads or customers.',
        },
        {
          title: 'Self-Service Control After Launch',
          description:
            'Whether via WordPress Elementor, Shopify Online Store 2.0, or a custom React + Node.js CMS dashboard, you stay in full control of your content.',
        },
        {
          title: 'Transparent & Dependable Delivery',
          description:
            'Clear communication, realistic timelines, thorough cross-device QA, and clean post-launch handover so there are never surprises.',
        },
      ],
      ctaEyebrow: 'Let’s Work Together',
      ctaTitle: 'Looking for a developer who cares about both design and engineering?',
      ctaSubtitle:
        'Whether you need a custom WordPress build, a Shopify store, or a full-stack React web app with its own CMS, let us talk through your project.',
    },
    projects: [
      {
        id: 'proj-1',
        slug: 'vibrascreener',
        title: 'VibraScreener',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2026',
        featured: true,
        published: true,
        order: 1,
        coverImage: '/uploads/portfolio/vibrascreener-1.jpg',
        images: [
          '/uploads/portfolio/vibrascreener-1.jpg',
          '/uploads/portfolio/vibrascreener-2.jpg',
          '/uploads/portfolio/vibrascreener-3.jpg',
          '/uploads/portfolio/vibrascreener-4.jpg',
        ],
        imageCaption:
          'VibraScreener custom WordPress Elementor website built from Figma design by Muhammad Farhan',
        accentColor: '#4563f5',
        tagline:
          'Custom WordPress website built with Elementor from a Figma design for VibraScreener, featuring structured product/solution sections, mobile responsiveness, and clear inquiry flows.',
        summary:
          'Converted a custom Figma design into a responsive WordPress website using Elementor for VibraScreener (vibrascreener.com). Organized solution details, visual sections, and contact/inquiry pathways into a clean, easy-to-navigate layout across desktop and mobile screens.',
        challenge:
          'Translating a custom Figma layout into WordPress with Elementor while keeping technical/solution information clear, visual spacing balanced, and performance smooth across screen sizes.',
        solution:
          'Built custom, mobile-responsive Elementor sections matching the Figma design system with clear visual hierarchy, validated inquiry/contact touchpoints, and foundational on-page SEO.',
        architecture:
          'Custom Elementor templates translated from Figma with responsive CSS breakpoints, validated inquiry flows, and modular CMS blocks.',
        impactMetrics: [
          'Custom Figma design translated cleanly into WordPress with Elementor',
          'Mobile-responsive layout across desktop, tablet, and mobile viewports',
          'Clear solution presentation with smooth inquiry and contact access',
          'Easy-to-manage Elementor sections for ongoing content updates',
        ],
        techStack: [
          'WordPress',
          'Elementor',
          'Figma to Elementor',
          'Custom Design',
          'Responsive CSS',
          'Form Validation',
        ],
        liveUrl: 'https://vibrascreener.com/',
        repoUrl: '',
        createdAt: '2026-03-10T10:00:00.000Z',
      },
      {
        id: 'proj-2',
        slug: 'sigma-clinical',
        title: 'Sigma Clinical',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2026',
        featured: false,
        published: true,
        order: 2,
        coverImage: '/uploads/portfolio/sigma-clinical-1.jpg',
        images: [
          '/uploads/portfolio/sigma-clinical-1.jpg',
          '/uploads/portfolio/sigma-clinical-2.jpg',
          '/uploads/portfolio/sigma-clinical-3.jpg',
          '/uploads/portfolio/sigma-clinical-4.jpg',
        ],
        imageCaption:
          'Sigma Clinical custom WordPress Elementor website built from Figma design by Muhammad Farhan',
        accentColor: '#4563f5',
        tagline:
          'Custom WordPress website built with Elementor from a Figma design for Sigma Clinical, featuring structured clinical research sections, mobile responsiveness, and clear inquiry flows.',
        summary:
          'Converted a custom Figma design into a responsive WordPress website using Elementor for Sigma Clinical (sigmaclinicalresearch.com). Organized clinical research information, credibility sections, and inquiry pathways into a clean, trustworthy layout across desktop and mobile devices.',
        challenge:
          'Presenting clinical research capabilities with clarity, credibility, and visual precision in WordPress with Elementor while keeping layouts balanced and responsive across screen sizes.',
        solution:
          'Built custom, mobile-responsive Elementor sections matching the Figma design system with clear visual hierarchy, validated contact/inquiry touchpoints, and foundational on-page SEO.',
        architecture:
          'Figma-to-Elementor component system with structured clinical capability blocks, validated inquiry forms, and on-page SEO foundations.',
        impactMetrics: [
          'Custom Figma design translated cleanly into WordPress with Elementor',
          'Mobile-responsive layout across desktop, tablet, and mobile screens',
          'Clear clinical research structure with accessible inquiry and contact flows',
          'Easy-to-manage Elementor sections for ongoing content updates',
        ],
        techStack: [
          'WordPress',
          'Elementor',
          'Figma to Elementor',
          'Custom Design',
          'Responsive CSS',
          'Form Validation',
        ],
        liveUrl: 'https://sigmaclinicalresearch.com/',
        repoUrl: '',
        createdAt: '2026-03-04T10:00:00.000Z',
      },
      {
        id: 'proj-3',
        slug: 'scheiern-custom-construction',
        title: 'Scheiern Custom Construction',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2026',
        featured: false,
        published: true,
        order: 3,
        coverImage: '/uploads/portfolio/scheiern-construction-1.jpg',
        images: [
          '/uploads/portfolio/scheiern-construction-1.jpg',
          '/uploads/portfolio/scheiern-construction-2.jpg',
          '/uploads/portfolio/scheiern-construction-3.jpg',
          '/uploads/portfolio/scheiern-construction-4.jpg',
        ],
        imageCaption:
          'Scheiern Custom Construction custom WordPress website built with Avada Builder',
        accentColor: '#4563f5',
        tagline:
          'Custom WordPress website built with Avada Builder for Scheiern Custom Construction across Northern Michigan, showcasing residential and commercial building services.',
        summary:
          'Developed a custom WordPress website for Scheiern Custom Construction using Avada Builder based on a tailored design system. Structured dedicated sections for new construction, remodeling, kitchens, bathrooms, decks, painting, local service areas, portfolio showcase, and project quote inquiries.',
        challenge:
          'Presenting multiple construction and remodeling services—along with regional service coverage across Leelanau, Benzie, and Grand Traverse counties—in a clear, scannable layout that converts visitors into quote inquiries without feeling crowded.',
        solution:
          'Built responsive Avada Builder sections with clear service blocks, direct call-to-action flows, local coverage highlights, and an accessible inquiry form so homeowners and commercial clients can easily request quotes across desktop and mobile devices.',
        architecture:
          'Avada Builder custom container architecture with modular service pages, regional coverage blocks, and quote capture forms.',
        impactMetrics: [
          'Custom design implemented in WordPress with Avada Builder',
          'Dedicated service sections for construction, remodeling, kitchens, baths, decks, and painting',
          'Mobile-friendly layout with clear quote and contact pathways',
        ],
        techStack: ['WordPress', 'Avada Builder', 'Custom CSS', 'Responsive Design'],
        liveUrl: 'https://scheiernconstruction.com/',
        repoUrl: '',
        createdAt: '2026-02-22T10:00:00.000Z',
      },
      {
        id: 'proj-4',
        slug: 'black-diamond-pro-wash',
        title: 'Black Diamond Pro Wash',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2026',
        featured: true,
        published: true,
        order: 4,
        coverImage: '/uploads/portfolio/black-diamond-pro-wash-1.jpg',
        images: [
          '/uploads/portfolio/black-diamond-pro-wash-1.jpg',
          '/uploads/portfolio/black-diamond-pro-wash-2.jpg',
          '/uploads/portfolio/black-diamond-pro-wash-3.jpg',
          '/uploads/portfolio/black-diamond-pro-wash-4.jpg',
        ],
        imageCaption:
          'Black Diamond Pro Wash custom WordPress website built with Avada Builder',
        accentColor: '#4563f5',
        tagline:
          'Custom WordPress website built with Avada Builder for Black Diamond Pro Wash in Traverse City, MI, featuring service showcases, before-and-after highlights, and quote request flows.',
        summary:
          'Designed and developed a custom WordPress website for Black Diamond Pro Wash using Avada Builder to showcase residential and commercial exterior cleaning services across Northern Michigan. Structured dedicated pages for exterior washing, window and roof cleaning, concrete care, rust removal, RV cleaning, winter services, client reviews, FAQs, and fast estimate inquiries.',
        challenge:
          'Organizing nine specialized exterior cleaning and disinfecting services alongside before-and-after visual proof, regional coverage details, and FAQ answers so homeowners and commercial clients could quickly find their service and request a free estimate.',
        solution:
          'Built responsive Avada Builder templates with clear service navigation, before-and-after comparison sections, trust-building testimonials, structured FAQ accordions, and a residential/commercial quote form optimized across desktop and mobile screens.',
        architecture:
          'Multi-page Avada Builder site featuring 9+ service templates, before-and-after galleries, FAQ accordions, and lead capture flows.',
        impactMetrics: [
          'Custom layout built in WordPress with Avada Builder across 9+ service pages',
          'Integrated before-and-after visual showcases, client reviews, and FAQ sections',
          'Streamlined residential and commercial free-estimate lead capture on mobile and desktop',
        ],
        techStack: ['WordPress', 'Avada Builder', 'Custom CSS', 'Responsive Design'],
        liveUrl: 'https://blackdiamondprowash.com/',
        repoUrl: '',
        createdAt: '2026-02-14T10:00:00.000Z',
      },
      {
        id: 'proj-5',
        slug: 'wiles-llc',
        title: 'WILES LLC (World Innovative Logistics & Energy Solutions)',
        category: 'Custom HTML Website',
        clientLabel: 'Client Project',
        year: '2026',
        featured: true,
        published: true,
        order: 5,
        coverImage: '/uploads/portfolio/wiles-llc-1.jpg',
        images: [
          '/uploads/portfolio/wiles-llc-1.jpg',
          '/uploads/portfolio/wiles-llc-2.jpg',
          '/uploads/portfolio/wiles-llc-3.jpg',
          '/uploads/portfolio/wiles-llc-4.jpg',
        ],
        imageCaption:
          'WILES LLC custom HTML transportation and logistics website with PHPMailer forms by Muhammad Farhan',
        accentColor: '#4563f5',
        tagline:
          'Custom HTML website built for World Innovative Logistics & Energy Solutions LLC (WILES LLC), featuring a responsive logistics layout, clean navigation, and PHPMailer-powered inquiry forms.',
        summary:
          'Built a lightweight, responsive custom HTML website for World Innovative Logistics & Energy Solutions LLC (wilesllc.com) operating in the transportation and logistics industry. Customized the layout, typography, and service sections to present logistics and energy solutions clearly, and integrated PHPMailer with client-side validation to ensure reliable, direct inquiry delivery.',
        challenge:
          'Presenting transportation, logistics, and energy services clearly in a fast, lightweight static-style layout while ensuring inquiry forms work reliably with secure SMTP email delivery instead of basic, unreliable mail functions.',
        solution:
          'Customized a clean, mobile-responsive HTML/CSS/JS frontend for smooth browsing across devices, added form validation, and wired up PHPMailer on the backend for dependable lead and inquiry notifications.',
        architecture:
          'Semantic HTML5/CSS3/JavaScript frontend paired with validated PHPMailer SMTP backend endpoints for reliable lead routing.',
        impactMetrics: [
          'Fast, lightweight custom HTML website tailored for transportation and logistics',
          'Mobile-responsive layout adapted cleanly for desktop, tablet, and mobile screens',
          'Reliable contact and inquiry forms powered by PHPMailer with validation',
          'Clean semantic structure with foundational on-page SEO',
        ],
        techStack: [
          'HTML',
          'CSS',
          'JavaScript',
          'PHPMailer',
          'Responsive Design',
          'Form Validation',
        ],
        liveUrl: 'https://wilesllc.com/',
        repoUrl: '',
        createdAt: '2026-02-02T10:00:00.000Z',
      },
      {
        id: 'proj-6',
        slug: 'bratty-girl',
        title: 'Bratty Girl',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2025',
        featured: true,
        published: true,
        order: 6,
        coverImage: '/uploads/portfolio/bratty-girl-1.jpg',
        images: [
          '/uploads/portfolio/bratty-girl-1.jpg',
          '/uploads/portfolio/bratty-girl-2.jpg',
          '/uploads/portfolio/bratty-girl-3.jpg',
          '/uploads/portfolio/bratty-girl-4.jpg',
        ],
        imageCaption:
          'Bratty Girl activewear WordPress Elementor and WooCommerce store by Muhammad Farhan',
        accentColor: '#4563f5',
        tagline:
          'Activewear and apparel store built with WordPress, Elementor, and WooCommerce for Bratty Girl, showcasing fitness wear, flared leggings, hoodies, and yoga essentials with a responsive shopping flow.',
        summary:
          'Designed and developed an online apparel store on WordPress using Elementor and WooCommerce for Bratty Girl (brattygirl.us). Structured product sections across fitness wear, flared leggings, hoodies, and yoga essentials so shoppers can browse collections, explore styles, and move through shopping seamlessly across desktop and mobile devices.',
        challenge:
          'Combining a bold, stylish activewear look in Elementor with smooth WooCommerce product browsing and mobile responsiveness so shoppers can easily explore collections like fitness wear, flared leggings, hoodies, and yoga essentials without friction.',
        solution:
          'Built responsive Elementor storefront sections integrated with WooCommerce for product presentation, category/collection flow, clear calls-to-action, mobile-first layout polish, and foundational on-page SEO.',
        architecture:
          'WordPress + WooCommerce catalog integrated with custom Elementor storefront templates and mobile-optimized collection browsing.',
        impactMetrics: [
          'Activewear eCommerce store built on WordPress with Elementor and WooCommerce',
          'Structured showcase for fitness wear, flared leggings, hoodies, and yoga essentials',
          'Mobile-responsive storefront layout across desktop, tablet, and mobile screens',
          'Easy-to-manage product and page sections for ongoing catalog updates',
        ],
        techStack: [
          'WordPress',
          'Elementor',
          'WooCommerce',
          'Responsive Design',
          'eCommerce UI',
          'Basic SEO',
        ],
        liveUrl: 'https://brattygirl.us/',
        repoUrl: '',
        createdAt: '2025-12-12T10:00:00.000Z',
      },
      {
        id: 'proj-7',
        slug: 'audio-visual-illuminations',
        title: 'Audio Visual Illuminations',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2025',
        featured: false,
        published: true,
        order: 7,
        coverImage: '/uploads/portfolio/audio-visual-illuminations-1.jpg',
        images: [
          '/uploads/portfolio/audio-visual-illuminations-1.jpg',
          '/uploads/portfolio/audio-visual-illuminations-2.jpg',
          '/uploads/portfolio/audio-visual-illuminations-3.jpg',
          '/uploads/portfolio/audio-visual-illuminations-4.jpg',
        ],
        imageCaption:
          'Audio Visual Illuminations custom WordPress website built with Elementor by Muhammad Farhan',
        accentColor: '#4563f5',
        tagline:
          'Custom WordPress website built with Elementor for Audio Visual Illuminations, featuring a bespoke layout, mobile-responsive sections, and streamlined inquiry flows.',
        summary:
          'Designed and developed a custom WordPress website for Audio Visual Illuminations using Elementor to showcase their audio-visual and illumination solutions clearly across desktop and mobile devices. Focused on clean visual hierarchy, structured service sections, and an easy-to-manage backend for ongoing content updates.',
        challenge:
          'Translating a custom visual design into WordPress with Elementor while keeping layouts balanced, fast-loading, and responsive across screen sizes without bloated code or complicated future editing.',
        solution:
          'Built modular, responsive Elementor templates with consistent spacing, crisp typography, validated contact/inquiry forms, and foundational on-page SEO optimized for both desktop and mobile visitors.',
        architecture:
          'Modular Elementor template system with custom CSS polish, validated inquiry capture, and fast-loading media sections.',
        impactMetrics: [
          'Custom design built from scratch in WordPress with Elementor',
          'Responsive layout adapted cleanly for desktop, tablet, and mobile screens',
          'Clear service presentation with streamlined inquiry and lead capture flow',
          'Easy-to-update modular CMS sections for ongoing content management',
        ],
        techStack: [
          'WordPress',
          'Elementor',
          'Custom Design',
          'Responsive CSS',
          'Form Validation',
          'Basic SEO',
        ],
        liveUrl: 'https://audiovisualilluminations.com/',
        repoUrl: '',
        createdAt: '2025-11-18T10:00:00.000Z',
      },
      {
        id: 'proj-8',
        slug: 'river-club',
        title: 'River Club',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2025',
        featured: false,
        published: true,
        order: 8,
        coverImage: '/uploads/portfolio/river-club-1.jpg',
        images: [
          '/uploads/portfolio/river-club-1.jpg',
          '/uploads/portfolio/river-club-2.jpg',
          '/uploads/portfolio/river-club-3.jpg',
          '/uploads/portfolio/river-club-4.jpg',
        ],
        imageCaption:
          'River Club custom WordPress website designed with Avada Builder',
        accentColor: '#4563f5',
        tagline:
          'Custom WordPress website built with Avada Builder for River Club, featuring tailored layouts, responsive sections, and smooth user navigation.',
        summary:
          'Designed and developed a custom WordPress website for River Club using Avada Builder based on a bespoke design direction. Focused on clean visual hierarchy, structured page sections, fast layout adaptability across screen sizes, and easy content management for the team.',
        challenge:
          'Translating a custom visual layout into flexible, maintainable WordPress page structures without bloated code, inconsistent spacing, or mobile layout shifts across Avada containers and elements.',
        solution:
          'Built modular, responsive layouts in WordPress using Avada Builder with consistent typography, spacing, and interactive components so pages render cleanly on desktop, tablet, and mobile while remaining simple to update.',
        architecture:
          'Custom Avada container and layout architecture engineered for zero mobile layout shift and straightforward editor updates.',
        impactMetrics: [
          'Custom layout faithfully implemented in WordPress with Avada Builder',
          'Responsive design across desktop, tablet, and mobile viewports',
          'Streamlined section structure for easy ongoing content updates',
        ],
        techStack: ['WordPress', 'Avada Builder', 'Custom CSS', 'Responsive Design'],
        liveUrl: 'https://rcglenarbor.com/',
        repoUrl: '',
        createdAt: '2025-10-08T10:00:00.000Z',
      },
      {
        id: 'proj-9',
        slug: 'coastal-dumpsters-llc',
        title: 'Coastal Dumpsters LLC',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2025',
        featured: false,
        published: true,
        order: 9,
        coverImage: '/uploads/portfolio/coastal-dumpsters-llc-1.jpg',
        images: [
          '/uploads/portfolio/coastal-dumpsters-llc-1.jpg',
          '/uploads/portfolio/coastal-dumpsters-llc-2.jpg',
          '/uploads/portfolio/coastal-dumpsters-llc-3.jpg',
          '/uploads/portfolio/coastal-dumpsters-llc-4.jpg',
        ],
        imageCaption:
          'Coastal Dumpsters LLC custom WordPress Elementor website built from Figma design by Muhammad Farhan',
        accentColor: '#4563f5',
        tagline:
          'Custom WordPress website built on Elementor from a Figma design for Coastal Dumpsters LLC, featuring service details, booking/inquiry flow, and mobile responsiveness.',
        summary:
          'Custom WordPress website built on Elementor from a Figma design for Coastal Dumpsters LLC (coastaldumpstersllc.com), featuring clear dumpster rental service details, booking/inquiry flow, and full mobile responsiveness.',
        challenge:
          'Translating a tailored Figma design into a high-converting WordPress service site where customers can quickly compare dumpster sizes, service areas, and submit booking inquiries on any device.',
        solution:
          'Engineered clean Elementor sections aligned with the Figma design tokens, paired with clear service comparison blocks, validated booking inquiry forms, and responsive mobile layouts.',
        architecture:
          'Figma-to-Elementor WordPress build with structured service options, responsive grids, and validated booking inquiry workflows.',
        impactMetrics: [
          'Custom Figma design translated accurately into WordPress with Elementor',
          'Mobile-responsive layout across desktop, tablet, and mobile viewports',
          'Clear dumpster rental service structure with streamlined inquiry access',
          'Easy-to-manage Elementor sections for ongoing content updates',
        ],
        techStack: [
          'WordPress',
          'Elementor',
          'Figma to Elementor',
          'Custom Design',
          'Responsive CSS',
          'Form Validation',
        ],
        liveUrl: 'https://www.coastaldumpstersllc.com/',
        repoUrl: '',
        createdAt: '2025-09-14T10:00:00.000Z',
      },
      {
        id: 'proj-10',
        slug: 'first-class-mailing-solutions',
        title: 'First Class Mailing Solutions',
        category: 'WordPress Website',
        clientLabel: 'Client Project',
        year: '2025',
        featured: false,
        published: true,
        order: 10,
        coverImage: '/uploads/portfolio/first-class-mailing-1.jpg',
        images: [
          '/uploads/portfolio/first-class-mailing-1.jpg',
          '/uploads/portfolio/first-class-mailing-2.jpg',
          '/uploads/portfolio/first-class-mailing-3.jpg',
          '/uploads/portfolio/first-class-mailing-4.jpg',
        ],
        imageCaption:
          'First Class Mailing Solutions custom WordPress Elementor website by Muhammad Farhan',
        accentColor: '#4563f5',
        tagline:
          'Custom WordPress website built with Elementor for First Class Mailing Solutions, featuring clear service sections, mobile responsiveness, and smooth inquiry flows.',
        summary:
          'Designed and developed a custom WordPress website on Elementor for First Class Mailing Solutions (firstclassmailingsolutions.com). Structured clean service sections, clear typography, and responsive layouts so prospective clients can explore mailing solutions and submit inquiries easily across desktop and mobile devices.',
        challenge:
          'Presenting mailing solution services in a clear, structured, and trustworthy layout on WordPress with Elementor while keeping spacing balanced and mobile browsing effortless.',
        solution:
          'Built responsive Elementor sections with a clean visual hierarchy, clear calls-to-action, validated contact/inquiry touchpoints, and foundational on-page SEO.',
        architecture:
          'WordPress + Elementor business site featuring structured service hierarchy, validated lead forms, and technical on-page SEO.',
        impactMetrics: [
          'Custom website built on WordPress with Elementor',
          'Mobile-responsive layout across desktop, tablet, and mobile screens',
          'Clear service structure with smooth inquiry and contact access',
          'Easy-to-manage Elementor sections for ongoing content updates',
        ],
        techStack: [
          'WordPress',
          'Elementor',
          'Custom Design',
          'Responsive CSS',
          'Form Validation',
          'Basic SEO',
        ],
        liveUrl: 'https://firstclassmailingsolutions.com/',
        repoUrl: '',
        createdAt: '2025-08-20T10:00:00.000Z',
      },
      {
        id: 'proj-11',
        slug: 'winnies-originals',
        title: "Winnie's Originals",
        category: 'Shopify Store',
        clientLabel: 'Client Project',
        year: '2025',
        featured: true,
        published: true,
        order: 11,
        coverImage: '/uploads/portfolio/winnies-originals-1.jpg',
        images: [
          '/uploads/portfolio/winnies-originals-1.jpg',
          '/uploads/portfolio/winnies-originals-2.jpg',
          '/uploads/portfolio/winnies-originals-3.jpg',
          '/uploads/portfolio/winnies-originals-4.jpg',
        ],
        imageCaption:
          "Winnie's Originals custom Shopify store built with theme customization and custom CSS by Muhammad Farhan",
        accentColor: '#4563f5',
        tagline:
          "Custom-designed Shopify store for Winnie's Originals, built by customizing theme elements and writing bespoke CSS for a clean, responsive shopping experience.",
        summary:
          "Built and styled a custom Shopify eCommerce store for Winnie's Originals (winniesoriginals.com). Rather than relying on a default, off-the-shelf look, the storefront was tailored by configuring Shopify theme sections and applying custom CSS to match the desired design system, typography, spacing, and mobile shopping flow.",
        challenge:
          "Achieving a fully custom visual layout within Shopify's theme structure while keeping pages lightweight, easy to edit from the Shopify admin, and responsive across desktop and mobile devices.",
        solution:
          'Structured reusable Shopify theme elements and layered clean, maintainable custom CSS on top to dial in the exact visual hierarchy, product presentation, navigation, and mobile-first storefront layout.',
        architecture:
          'Customized Shopify Online Store 2.0 sections enhanced with modular custom CSS and mobile-first merchandising templates.',
        impactMetrics: [
          'Custom-styled Shopify storefront built with tailored theme elements and custom CSS',
          'Mobile-responsive product browsing and shopping flow across desktop and mobile',
          'Consistent brand aesthetics with clean spacing, typography, and layout polish',
          'Easy-to-manage Shopify sections for ongoing product and content updates',
        ],
        techStack: [
          'Shopify',
          'Custom CSS',
          'Theme Customization',
          'Responsive Design',
          'eCommerce UI',
          'Basic SEO',
        ],
        liveUrl: 'http://winniesoriginals.com/',
        repoUrl: '',
        createdAt: '2025-07-05T10:00:00.000Z',
      },
      {
        id: 'proj-12',
        slug: 'brandnora',
        title: 'Brandnora',
        category: 'React Application',
        clientLabel: 'Client Project',
        year: '2026',
        featured: true,
        published: true,
        order: 12,
        coverImage: '/uploads/portfolio/brandnora-1.jpg',
        images: [
          '/uploads/portfolio/brandnora-1.jpg',
          '/uploads/portfolio/brandnora-2.jpg',
          '/uploads/portfolio/brandnora-3.jpg',
          '/uploads/portfolio/brandnora-4.jpg',
        ],
        imageCaption:
          'Brandnora React, Vite, and Supabase website with complete custom CMS deployed on Netlify by Muhammad Farhan',
        accentColor: '#4563f5',
        tagline:
          'Full-stack React, Vite, and Supabase web application for Brandnora with a complete custom CMS to manage the entire site, self-deployed on Netlify.',
        summary:
          'Designed, built, and deployed Brandnora (brandnora.netlify.app) using React, Vite, and Supabase. Beyond the responsive frontend, built a complete custom CMS connected to Supabase that gives full control over website content and sections from one dashboard. Leveraged an AI-assisted development workflow for rapid architecture, frontend polish, and backend integration, then self-deployed the production build on Netlify.',
        challenge:
          'Building a fast, modern website that is not hardcoded—requiring a full custom admin CMS connected to a real database so every section and piece of content can be updated cleanly without touching code.',
        solution:
          'Developed a component-based React + Vite frontend paired with a Supabase-powered backend and custom CMS dashboard for end-to-end site management, streamlined development with AI-assisted workflows, and deployed the live build on Netlify.',
        architecture:
          'React + Vite SPA connected to Supabase Postgres/Storage with a protected custom CMS dashboard and automated Netlify production deployment.',
        impactMetrics: [
          'Built a full-stack web application using React, Vite, and Supabase',
          'Developed a complete custom CMS for full control over website content from one dashboard',
          'Streamlined development, UI polish, and backend wiring with an AI-assisted workflow',
          'Responsive interface across desktop, tablet, and mobile screens, self-deployed on Netlify',
        ],
        techStack: [
          'React',
          'Vite',
          'Supabase',
          'Custom CMS',
          'Netlify',
          'AI-Assisted Development',
        ],
        liveUrl: 'https://brandnora.netlify.app/',
        repoUrl: '',
        createdAt: '2026-04-01T10:00:00.000Z',
      },
    ],
    skills: [
      { id: 'sk-1', name: 'React & Next.js', category: 'Frontend', level: 95, summary: 'Building fast, clean, component-based websites and single-page apps' },
      { id: 'sk-2', name: 'Node.js & Express', category: 'Backend', level: 94, summary: 'REST APIs, authentication, file uploads, and payment integrations' },
      { id: 'sk-3', name: 'GSAP & Three.js', category: 'Frontend', level: 91, summary: 'Scroll-based 3D worlds, smooth timelines, and interactive motion' },
      { id: 'sk-4', name: 'JavaScript / TypeScript', category: 'Frontend', level: 93, summary: 'Clean, maintainable code for reliable web applications' },
      { id: 'sk-5', name: 'MongoDB & PostgreSQL', category: 'Backend', level: 89, summary: 'Structured databases, fast queries, and clean data modeling' },
      { id: 'sk-6', name: 'Custom Admin Panels', category: 'Backend', level: 92, summary: 'Easy dashboards so clients can manage content and orders themselves' },
      { id: 'sk-7', name: 'Git, Docker & Deployment', category: 'DevOps', level: 86, summary: 'Hosting setup, CI/CD workflows, and reliable production launches' },
      { id: 'sk-8', name: 'Responsive UI & UX', category: 'Frontend', level: 92, summary: 'Mobile-friendly layouts that look great on phones, tablets, and desktops' },
    ],
    experiences: [
      {
        id: 'exp-1',
        period: 'Jun 2026 — Present · 7 mos',
        role: 'Sr. CMS Developer',
        company: 'Sybrid Private Limited - A Lakson Group Company',
        location: 'On-site',
        description:
          'Sr CMS Developer / WordPress / WooCommerce / Elementor / AI / Custom Development',
        highlights: [
          'Wix Website Builder, PSD to WordPress and +5 skills',
        ],
      },
      {
        id: 'exp-2',
        period: 'Jan 2025 — Nov 2025 · 11 mos',
        role: 'CMS Developer',
        company: 'TechClone (Pvt) Ltd.',
        location: 'On-site',
        description:
          'At TechClone, I worked as a Senior Web Developer, contributing to real-world projects by developing high-quality WordPress websites. My role involved creating scalable designs, improving performance, and... more',
        highlights: [
          'Content Management Systems (CMS)',
        ],
      },
      {
        id: 'exp-3',
        period: 'Mar 2023 — Apr 2025 · 2 yrs 2 mos',
        role: 'WordPress Developer',
        company: 'Voxtron (Pvt) Ltd.',
        location: 'On-site',
        description:
          'Developed 12+ CMS-based websites with advanced animations and interactions. Implemented custom e-commerce solutions with 25% more conversions.',
        highlights: [
          'PSD to WordPress, Elementor and +5 skills',
        ],
      },
      {
        id: 'exp-4',
        period: 'Sep 2023 — Nov 2023 · 3 mos',
        role: 'Web Developer Internship',
        company: 'ITSec Pvt Ltd.',
        location: 'Pakistan · On-site',
        description:
          'While interning at ITSec PVT LTD as a Web Developer, I gained practical experience in web development, working with technologies like HTML, CSS, and Bootstrap. I also became familiar with various... more',
        highlights: [
          'WordPress, MySQL and +4 skills',
        ],
      },
    ],
    messages: [
      {
        id: 'msg-1',
        name: 'Usman Tariq',
        email: 'usman@northstar.pk',
        subject: 'Company Website + Custom Admin Panel',
        message:
          'Assalam o Alaikum Muhammad Farhan, saw your portfolio and really liked how clean it is. We want a new React website for our business next month.',
        read: false,
        createdAt: '2026-12-16T14:30:00.000Z',
      },
    ],
  };
}
