import { useEffect, useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export function Navbar({ profile }) {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="brand-mark" aria-label="Muhammad Farhan Home">
          <BrandLogo showTagline />
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#platforms" className="nav-link">
            Stack
          </a>
          <a href="#projects" className="nav-link">
            Portfolio
          </a>
          <a href="#skills" className="nav-link">
            Skills
          </a>
          <a href="#experience" className="nav-link">
            Experience
          </a>
          <a href="#contact" className="nav-link">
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
          <a href="#contact" className="btn btn-primary btn-sm" aria-label="Hire me">
            <span>Hire Me</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
