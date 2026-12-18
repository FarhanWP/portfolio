import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export function Navbar({ profile }) {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="brand-mark" aria-label="Muhammad Farhan Home">
          <BrandLogo showTagline />
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <Link to="/about" className={`nav-link ${pathname === '/about' ? 'is-active' : ''}`}>
            About
          </Link>
          <a href={isHome ? '#platforms' : '/#platforms'} className="nav-link">
            Stack
          </a>
          <Link to="/services" className={`nav-link ${pathname === '/services' ? 'is-active' : ''}`}>
            Services
          </Link>
          <Link
            to="/portfolio"
            className={`nav-link ${pathname.startsWith('/portfolio') ? 'is-active' : ''}`}
          >
            Portfolio
          </Link>
          <a href={isHome ? '#skills' : '/#skills'} className="nav-link">
            Skills
          </a>
          <a href={isHome ? '#experience' : '/#experience'} className="nav-link">
            Experience
          </a>
          <a href={isHome ? '#contact' : '/#contact'} className="nav-link">
            Contact
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {profile?.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              LinkedIn
            </a>
          )}
          <a href={isHome ? '#contact' : '/#contact'} className="btn btn-primary btn-sm" aria-label="Hire me">
            <span>Hire Me</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
