import { BrandLogo } from './BrandLogo.jsx';

export function Footer({ profile }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
          <BrandLogo size="sm" />
          <span style={{ color: 'var(--text-muted)' }}>
            · Full Stack Developer ({profile?.workingSince || 'Since 2021'})
          </span>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          {profile?.linkedinUrl && (
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="nav-link">
              LinkedIn
            </a>
          )}
          {profile?.githubUrl && (
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="nav-link">
              GitHub
            </a>
          )}
          <a
            href="#top"
            className="nav-link"
            style={{ color: 'var(--brand-blue)' }}
            onClick={(e) => {
              if (window.location.pathname !== '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
