import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Briefcase,
  Code2,
  ExternalLink,
  FolderGit2,
  Inbox,
  LayoutTemplate,
  LogOut,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import { BrandLogo } from '../components/BrandLogo.jsx';

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  category: 'WordPress Website',
  clientLabel: 'Client Project',
  year: '2026',
  order: 1,
  published: true,
  featured: true,
  coverImage: '/uploads/cover-pulsegrid.svg',
  imagesText: '',
  imageCaption: '',
  accentColor: '#4563f5',
  tagline: '',
  summary: '',
  challenge: '',
  solution: '',
  architecture: '',
  impactMetrics: '',
  techStack: '',
  liveUrl: '',
  repoUrl: '',
};

const EMPTY_SKILL = {
  name: '',
  category: 'Frontend',
  level: 90,
  summary: '',
};

const EMPTY_EXP = {
  period: '2026',
  role: '',
  company: '',
  location: 'Remote',
  description: '',
  highlights: '',
};

export function AdminDashboardPage() {
  const { admin, loading, logout } = useAuth();
  const [tab, setTab] = useState('profile');
  const [toast, setToast] = useState('');

  const [profile, setProfile] = useState(null);
  const [portfolioPage, setPortfolioPage] = useState(null);
  const [aboutPage, setAboutPage] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [messages, setMessages] = useState([]);

  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);
  const [editingProjectId, setEditingProjectId] = useState(null);

  const [skillForm, setSkillForm] = useState(EMPTY_SKILL);
  const [editingSkillId, setEditingSkillId] = useState(null);

  const [expForm, setExpForm] = useState(EMPTY_EXP);
  const [editingExpId, setEditingExpId] = useState(null);

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [uploading, setUploading] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);

  function notify(msg) {
    setToast(msg);
    window.clearTimeout(notify._timer);
    notify._timer = window.setTimeout(() => setToast(''), 3200);
  }

  async function loadAll() {
    try {
      const [portfolio, adminProjects, inbox] = await Promise.all([
        api.getPortfolio(),
        api.getAdminProjects(),
        api.getMessages(),
      ]);
      setProfile({
        ...portfolio.profile,
        marqueeText: (portfolio.profile?.marqueeItems || []).join(', '),
      });
      setPortfolioPage(portfolio.portfolioPage || {});
      setAboutPage({
        ...(portfolio.aboutPage || {}),
        storyText: (portfolio.aboutPage?.storyParagraphs || []).join('\n\n'),
      });
      setProjects(adminProjects);
      setSkills(portfolio.skills || []);
      setExperiences(portfolio.experiences || []);
      setMessages(inbox || []);
    } catch (err) {
      notify(err.message || 'Failed to load CMS data.');
    }
  }

  useEffect(() => {
    if (admin) {
      loadAll();
    }
  }, [admin]);

  if (loading) {
    return (
      <div className="container" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <span>Verifying CMS session...</span>
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    try {
      const payload = {
        ...profile,
        marqueeItems: String(profile.marqueeText || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      delete payload.marqueeText;
      const saved = await api.updateProfile(payload);
      setProfile({ ...saved, marqueeText: (saved.marqueeItems || []).join(', ') });
      notify('Profile & Hero updated live!');
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleHeroPhotoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingHero(true);
    try {
      const res = await api.uploadImage(file);
      setProfile((prev) => ({ ...prev, heroImage: res.url }));
      notify('Hero photo uploaded! Click "Save Profile Changes" to publish.');
    } catch (err) {
      notify(err.message);
    } finally {
      setUploadingHero(false);
    }
  }

  async function handleSaveAboutPage(e) {
    e.preventDefault();
    try {
      const storyParagraphs = String(aboutPage.storyText || '')
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);
      const payload = { ...aboutPage, storyParagraphs };
      delete payload.storyText;
      const saved = await api.updateAboutPage(payload);
      setAboutPage({ ...saved, storyText: (saved.storyParagraphs || []).join('\n\n') });
      notify('About page updated live!');
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleSavePortfolioPage(e) {
    e.preventDefault();
    try {
      const saved = await api.updatePortfolioPage(portfolioPage);
      setPortfolioPage(saved);
      notify('Portfolio page settings updated!');
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploadImage(file);
      setProjectForm((prev) => ({
        ...prev,
        coverImage: res.url,
        imagesText: prev.imagesText ? `${res.url}\n${prev.imagesText}` : res.url,
      }));
      notify('Project cover image uploaded.');
    } catch (err) {
      notify(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleGalleryUpload(e) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const res = await api.uploadImages(files);
      const joined = (res.urls || []).join('\n');
      setProjectForm((prev) => ({
        ...prev,
        coverImage: prev.coverImage || res.urls?.[0] || '',
        imagesText: prev.imagesText ? `${prev.imagesText}\n${joined}` : joined,
      }));
      notify(`${res.urls?.length || 0} gallery images uploaded.`);
    } catch (err) {
      notify(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveProject(e) {
    e.preventDefault();
    try {
      const images = String(projectForm.imagesText || '')
        .split(/[\n,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      const payload = {
        ...projectForm,
        images,
      };
      delete payload.imagesText;

      if (editingProjectId) {
        await api.updateProject(editingProjectId, payload);
        notify('Project updated.');
      } else {
        await api.createProject(payload);
        notify('Project created.');
      }
      setProjectForm(EMPTY_PROJECT);
      setEditingProjectId(null);
      await loadAll();
    } catch (err) {
      notify(err.message);
    }
  }

  function startEditProject(p) {
    setEditingProjectId(p.id);
    setProjectForm({
      ...EMPTY_PROJECT,
      ...p,
      imagesText: (p.images || (p.coverImage ? [p.coverImage] : [])).join('\n'),
      impactMetrics: (p.impactMetrics || []).join(', '),
      techStack: (p.techStack || []).join(', '),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDeleteProject(id) {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      await api.deleteProject(id);
      notify('Project deleted.');
      await loadAll();
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleSaveSkill(e) {
    e.preventDefault();
    try {
      if (editingSkillId) {
        await api.updateSkill(editingSkillId, skillForm);
        notify('Skill updated.');
      } else {
        await api.createSkill(skillForm);
        notify('Skill added.');
      }
      setSkillForm(EMPTY_SKILL);
      setEditingSkillId(null);
      await loadAll();
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleDeleteSkill(id) {
    try {
      await api.deleteSkill(id);
      notify('Skill removed.');
      await loadAll();
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleSaveExperience(e) {
    e.preventDefault();
    try {
      if (editingExpId) {
        await api.updateExperience(editingExpId, expForm);
        notify('Experience updated.');
      } else {
        await api.createExperience(expForm);
        notify('Experience added.');
      }
      setExpForm(EMPTY_EXP);
      setEditingExpId(null);
      await loadAll();
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleDeleteExperience(id) {
    try {
      await api.deleteExperience(id);
      notify('Experience deleted.');
      await loadAll();
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleToggleRead(msg) {
    try {
      await api.toggleMessageRead(msg.id, !msg.read);
      await loadAll();
    } catch (err) {
      notify(err.message);
    }
  }

  async function handleDeleteMessage(id) {
    try {
      await api.deleteMessage(id);
      notify('Message deleted.');
      await loadAll();
    } catch (err) {
      notify(err.message);
    }
  }

  async function handlePasswordUpdate(e) {
    e.preventDefault();
    try {
      const res = await api.changePassword(pwForm);
      setPwForm({ currentPassword: '', newPassword: '' });
      notify(res.message);
    } catch (err) {
      notify(err.message);
    }
  }

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="admin-shell">
      <div className="container">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <BrandLogo />
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', borderLeft: '1px solid var(--border-subtle)', paddingLeft: 12 }}>
              CMS Admin · {admin.email}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={loadAll}>
              <RefreshCw size={14} />
              <span>Refresh</span>
            </button>
            <Link to="/" className="btn btn-primary btn-sm">
              <span>View Live Site</span>
              <ExternalLink size={14} />
            </Link>
            <button type="button" className="btn btn-danger btn-sm" onClick={logout}>
              <LogOut size={14} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <div className="admin-stats-grid">
          <div className="admin-card">
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>PROJECTS</div>
            <div className="hero-metric__val">{projects.length}</div>
          </div>
          <div className="admin-card">
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>SKILLS</div>
            <div className="hero-metric__val">{skills.length}</div>
          </div>
          <div className="admin-card">
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>EXPERIENCE</div>
            <div className="hero-metric__val">{experiences.length}</div>
          </div>
          <div className="admin-card">
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>UNREAD INBOX</div>
            <div className="hero-metric__val" style={{ color: unreadCount ? 'var(--brand-blue)' : undefined }}>
              {unreadCount}
            </div>
          </div>
        </div>

        <nav className="admin-tabs" aria-label="CMS Sections">
          <button type="button" className={`admin-tab ${tab === 'profile' ? 'is-active' : ''}`} onClick={() => setTab('profile')}>
            <UserCheck size={15} /> Profile & Hero Photo
          </button>
          <button type="button" className={`admin-tab ${tab === 'aboutPage' ? 'is-active' : ''}`} onClick={() => setTab('aboutPage')}>
            <UserCheck size={15} /> About Page
          </button>
          <button type="button" className={`admin-tab ${tab === 'portfolioPage' ? 'is-active' : ''}`} onClick={() => setTab('portfolioPage')}>
            <LayoutTemplate size={15} /> Portfolio Page
          </button>
          <button type="button" className={`admin-tab ${tab === 'projects' ? 'is-active' : ''}`} onClick={() => setTab('projects')}>
            <FolderGit2 size={15} /> Projects
          </button>
          <button type="button" className={`admin-tab ${tab === 'skills' ? 'is-active' : ''}`} onClick={() => setTab('skills')}>
            <Code2 size={15} /> Skills
          </button>
          <button type="button" className={`admin-tab ${tab === 'experience' ? 'is-active' : ''}`} onClick={() => setTab('experience')}>
            <Briefcase size={15} /> Experience
          </button>
          <button type="button" className={`admin-tab ${tab === 'messages' ? 'is-active' : ''}`} onClick={() => setTab('messages')}>
            <Inbox size={15} /> Inbox ({messages.length})
          </button>
          <button type="button" className={`admin-tab ${tab === 'security' ? 'is-active' : ''}`} onClick={() => setTab('security')}>
            <Shield size={15} /> Security
          </button>
        </nav>

        {/* PROFILE & HERO PHOTO TAB */}
        {tab === 'profile' && profile && (
          <form className="admin-card form-grid" onSubmit={handleSaveProfile}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-navy)' }}>
              Profile, Hero Intro & Your Photo
            </h2>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                flexWrap: 'wrap',
                padding: '1rem',
                background: 'var(--bg-soft)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <img
                src={profile.heroImage || '/uploads/farhan-hero-placeholder.svg'}
                alt="Hero preview"
                style={{ width: 96, height: 108, objectFit: 'cover', borderRadius: 12, border: '2px solid var(--brand-blue)' }}
              />
              <div style={{ flex: 1, minWidth: 220, display: 'grid', gap: 8 }}>
                <div className="field">
                  <label>Hero Portrait Image URL (or Upload Photo)</label>
                  <input
                    className="input"
                    value={profile.heroImage || ''}
                    onChange={(e) => setProfile({ ...profile, heroImage: e.target.value })}
                  />
                </div>
                <div>
                  <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
                    <Upload size={14} />
                    <span>{uploadingHero ? 'Uploading Photo...' : 'Upload Your Photo'}</span>
                    <input type="file" accept="image/*" hidden onChange={handleHeroPhotoUpload} />
                  </label>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label>Developer Name</label>
                <input className="input" value={profile.name || ''} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </div>
              <div className="field">
                <label>Working Since Label</label>
                <input className="input" value={profile.workingSince || ''} onChange={(e) => setProfile({ ...profile, workingSince: e.target.value })} />
              </div>
              <div className="field">
                <label>Location</label>
                <input className="input" value={profile.location || ''} onChange={(e) => setProfile({ ...profile, location: e.target.value })} />
              </div>
              <div className="field">
                <label>Public Email</label>
                <input className="input" value={profile.email || ''} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
              </div>
            </div>

            <div className="field">
              <label>Hero Eyebrow</label>
              <input className="input" value={profile.heroEyebrow || ''} onChange={(e) => setProfile({ ...profile, heroEyebrow: e.target.value })} />
            </div>

            <div className="field">
              <label>Availability Pill Text</label>
              <input className="input" value={profile.availabilityText || ''} onChange={(e) => setProfile({ ...profile, availabilityText: e.target.value })} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label>Hero Line 1</label>
                <input className="input" value={profile.heroTitleLine1 || ''} onChange={(e) => setProfile({ ...profile, heroTitleLine1: e.target.value })} />
              </div>
              <div className="field">
                <label>Hero Line 2 (Blue Accent)</label>
                <input className="input" value={profile.heroTitleLine2 || ''} onChange={(e) => setProfile({ ...profile, heroTitleLine2: e.target.value })} />
              </div>
              <div className="field">
                <label>Hero Line 3</label>
                <input className="input" value={profile.heroTitleLine3 || ''} onChange={(e) => setProfile({ ...profile, heroTitleLine3: e.target.value })} />
              </div>
            </div>

            <div className="field">
              <label>Hero Intro Summary (Tell Visitors Who You Are)</label>
              <textarea className="textarea" value={profile.heroSubtitle || ''} onChange={(e) => setProfile({ ...profile, heroSubtitle: e.target.value })} />
            </div>

            <div className="field">
              <label>About Headline</label>
              <input className="input" value={profile.aboutHeadline || ''} onChange={(e) => setProfile({ ...profile, aboutHeadline: e.target.value })} />
            </div>

            <div className="field">
              <label>About Bio</label>
              <textarea className="textarea" value={profile.aboutBio || ''} onChange={(e) => setProfile({ ...profile, aboutBio: e.target.value })} />
            </div>

            <div className="field">
              <label>Marquee Skills (comma separated)</label>
              <input className="input" value={profile.marqueeText || ''} onChange={(e) => setProfile({ ...profile, marqueeText: e.target.value })} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label>Experience Metric</label>
                <input className="input" value={profile.yearsExperience || ''} onChange={(e) => setProfile({ ...profile, yearsExperience: e.target.value })} />
              </div>
              <div className="field">
                <label>Projects Delivered</label>
                <input className="input" value={profile.projectsShipped || ''} onChange={(e) => setProfile({ ...profile, projectsShipped: e.target.value })} />
              </div>
              <div className="field">
                <label>Active Track Label</label>
                <input className="input" value={profile.uptimeRecord || ''} onChange={(e) => setProfile({ ...profile, uptimeRecord: e.target.value })} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={Boolean(profile.isAvailable)}
                  onChange={(e) => setProfile({ ...profile, isAvailable: e.target.checked })}
                />
                <span>Show "Available" badge on Hero</span>
              </label>

              <button type="submit" className="btn btn-primary">
                Save Profile Changes
              </button>
            </div>
          </form>
        )}

        {/* PORTFOLIO PAGE SETTINGS TAB */}
        {tab === 'aboutPage' && aboutPage && (
          <form className="admin-card form-grid" onSubmit={handleSaveAboutPage}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-navy)' }}>
                About Page Content (/about)
              </h2>
              <Link to="/about" className="btn btn-ghost btn-sm">
                <span>Preview /about</span>
                <ExternalLink size={14} />
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label>Eyebrow Badge</label>
                <input
                  className="input"
                  value={aboutPage.eyebrow || ''}
                  onChange={(e) => setAboutPage({ ...aboutPage, eyebrow: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Bottom CTA Eyebrow</label>
                <input
                  className="input"
                  value={aboutPage.ctaEyebrow || ''}
                  onChange={(e) => setAboutPage({ ...aboutPage, ctaEyebrow: e.target.value })}
                />
              </div>
            </div>

            <div className="field">
              <label>Main Headline (H1)</label>
              <input
                className="input"
                value={aboutPage.headline || ''}
                onChange={(e) => setAboutPage({ ...aboutPage, headline: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Hero Intro Lead</label>
              <textarea
                className="textarea"
                value={aboutPage.introLead || ''}
                onChange={(e) => setAboutPage({ ...aboutPage, introLead: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Full Story Paragraphs (separate paragraphs with a blank line)</label>
              <textarea
                className="textarea"
                rows={6}
                value={aboutPage.storyText || ''}
                onChange={(e) => setAboutPage({ ...aboutPage, storyText: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Personal Philosophy Quote</label>
              <input
                className="input"
                value={aboutPage.quote || ''}
                onChange={(e) => setAboutPage({ ...aboutPage, quote: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Bottom CTA Title</label>
              <input
                className="input"
                value={aboutPage.ctaTitle || ''}
                onChange={(e) => setAboutPage({ ...aboutPage, ctaTitle: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Bottom CTA Subtitle</label>
              <textarea
                className="textarea"
                value={aboutPage.ctaSubtitle || ''}
                onChange={(e) => setAboutPage({ ...aboutPage, ctaSubtitle: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">
                Save About Page Changes
              </button>
            </div>
          </form>
        )}

        {tab === 'portfolioPage' && portfolioPage && (
          <form className="admin-card form-grid" onSubmit={handleSavePortfolioPage}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-navy)' }}>
                Portfolio Page & Case Study Copy (/portfolio)
              </h2>
              <Link to="/portfolio" className="btn btn-ghost btn-sm">
                <span>Preview /portfolio</span>
                <ExternalLink size={14} />
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label>Eyebrow Badge</label>
                <input
                  className="input"
                  value={portfolioPage.eyebrow || ''}
                  onChange={(e) => setPortfolioPage({ ...portfolioPage, eyebrow: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Default Card Label</label>
                <input
                  className="input"
                  value={portfolioPage.cardLabel || ''}
                  onChange={(e) => setPortfolioPage({ ...portfolioPage, cardLabel: e.target.value })}
                />
              </div>
            </div>

            <div className="field">
              <label>Portfolio Headline (H1)</label>
              <input
                className="input"
                value={portfolioPage.headline || ''}
                onChange={(e) => setPortfolioPage({ ...portfolioPage, headline: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Portfolio Subheading</label>
              <textarea
                className="textarea"
                value={portfolioPage.subheading || ''}
                onChange={(e) => setPortfolioPage({ ...portfolioPage, subheading: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label>Bottom CTA Eyebrow</label>
                <input
                  className="input"
                  value={portfolioPage.ctaEyebrow || ''}
                  onChange={(e) => setPortfolioPage({ ...portfolioPage, ctaEyebrow: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Bottom CTA Title</label>
                <input
                  className="input"
                  value={portfolioPage.ctaTitle || ''}
                  onChange={(e) => setPortfolioPage({ ...portfolioPage, ctaTitle: e.target.value })}
                />
              </div>
            </div>

            <div className="field">
              <label>Bottom CTA Subtitle</label>
              <textarea
                className="textarea"
                value={portfolioPage.ctaSubtitle || ''}
                onChange={(e) => setPortfolioPage({ ...portfolioPage, ctaSubtitle: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label>CTA Button Text</label>
                <input
                  className="input"
                  value={portfolioPage.ctaButtonText || ''}
                  onChange={(e) => setPortfolioPage({ ...portfolioPage, ctaButtonText: e.target.value })}
                />
              </div>
              <div className="field">
                <label>CTA Button URL</label>
                <input
                  className="input"
                  value={portfolioPage.ctaButtonUrl || ''}
                  onChange={(e) => setPortfolioPage({ ...portfolioPage, ctaButtonUrl: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Case Study CTA Title</label>
                <input
                  className="input"
                  value={portfolioPage.caseStudyCtaTitle || ''}
                  onChange={(e) => setPortfolioPage({ ...portfolioPage, caseStudyCtaTitle: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Case Study CTA Button</label>
                <input
                  className="input"
                  value={portfolioPage.caseStudyCtaButton || ''}
                  onChange={(e) => setPortfolioPage({ ...portfolioPage, caseStudyCtaButton: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">
                Save Portfolio Page Settings
              </button>
            </div>
          </form>
        )}

        {/* PROJECTS TAB */}
        {tab === 'projects' && (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <form className="admin-card form-grid" onSubmit={handleSaveProject}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-navy)' }}>
                  {editingProjectId ? 'Edit Portfolio Project' : 'Add New Project'}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setEditingProjectId(null);
                      setProjectForm(EMPTY_PROJECT);
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="field">
                  <label>Project Title</label>
                  <input
                    className="input"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm((f) => ({ ...f, title: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>Slug (URL)</label>
                  <input
                    className="input"
                    placeholder="auto-generated-if-empty"
                    value={projectForm.slug || ''}
                    onChange={(e) => setProjectForm((f) => ({ ...f, slug: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>Category</label>
                  <input
                    className="input"
                    value={projectForm.category}
                    onChange={(e) => setProjectForm((f) => ({ ...f, category: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>Client Label</label>
                  <input
                    className="input"
                    value={projectForm.clientLabel || ''}
                    onChange={(e) => setProjectForm((f) => ({ ...f, clientLabel: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>Year</label>
                  <input
                    className="input"
                    value={projectForm.year}
                    onChange={(e) => setProjectForm((f) => ({ ...f, year: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>Display Order</label>
                  <input
                    type="number"
                    className="input"
                    value={projectForm.order}
                    onChange={(e) => setProjectForm((f) => ({ ...f, order: Number(e.target.value) }))}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'end' }}>
                <div className="field">
                  <label>Cover Image URL or Upload</label>
                  <input
                    className="input"
                    value={projectForm.coverImage}
                    onChange={(e) => setProjectForm((f) => ({ ...f, coverImage: e.target.value }))}
                  />
                </div>
                <label className="btn btn-ghost btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={14} />
                  <span>{uploading ? 'Uploading...' : 'Upload Cover'}</span>
                  <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'end' }}>
                <div className="field">
                  <label>Gallery Screenshots (one URL per line)</label>
                  <textarea
                    className="textarea"
                    rows={3}
                    placeholder="/uploads/portfolio/site-1.jpg"
                    value={projectForm.imagesText || ''}
                    onChange={(e) => setProjectForm((f) => ({ ...f, imagesText: e.target.value }))}
                  />
                </div>
                <label className="btn btn-ghost btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={14} />
                  <span>{uploading ? 'Uploading...' : 'Upload Multiple'}</span>
                  <input type="file" accept="image/*" multiple hidden onChange={handleGalleryUpload} />
                </label>
              </div>

              <div className="field">
                <label>Gallery Image Caption</label>
                <input
                  className="input"
                  value={projectForm.imageCaption || ''}
                  onChange={(e) => setProjectForm((f) => ({ ...f, imageCaption: e.target.value }))}
                />
              </div>

              <div className="field">
                <label>Card Summary / Tagline</label>
                <input
                  className="input"
                  value={projectForm.tagline}
                  onChange={(e) => setProjectForm((f) => ({ ...f, tagline: e.target.value }))}
                />
              </div>

              <div className="field">
                <label>Project Overview</label>
                <textarea
                  className="textarea"
                  value={projectForm.summary}
                  onChange={(e) => setProjectForm((f) => ({ ...f, summary: e.target.value }))}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                <div className="field">
                  <label>The Challenge</label>
                  <textarea
                    className="textarea"
                    value={projectForm.challenge || ''}
                    onChange={(e) => setProjectForm((f) => ({ ...f, challenge: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>The Solution</label>
                  <textarea
                    className="textarea"
                    value={projectForm.solution || ''}
                    onChange={(e) => setProjectForm((f) => ({ ...f, solution: e.target.value }))}
                  />
                </div>
              </div>

              <div className="field">
                <label>Architecture Notes</label>
                <input
                  className="input"
                  value={projectForm.architecture}
                  onChange={(e) => setProjectForm((f) => ({ ...f, architecture: e.target.value }))}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div className="field">
                  <label>Tech Stack (comma separated)</label>
                  <input
                    className="input"
                    placeholder="React, Node.js, GSAP, Redis"
                    value={projectForm.techStack}
                    onChange={(e) => setProjectForm((f) => ({ ...f, techStack: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>Impact Metrics (comma separated)</label>
                  <input
                    className="input"
                    placeholder="99.9% uptime, 45ms latency"
                    value={projectForm.impactMetrics}
                    onChange={(e) => setProjectForm((f) => ({ ...f, impactMetrics: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>Live URL</label>
                  <input
                    className="input"
                    value={projectForm.liveUrl}
                    onChange={(e) => setProjectForm((f) => ({ ...f, liveUrl: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>GitHub Repo URL</label>
                  <input
                    className="input"
                    value={projectForm.repoUrl}
                    onChange={(e) => setProjectForm((f) => ({ ...f, repoUrl: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 }}>
                    <input
                      type="checkbox"
                      checked={projectForm.published !== false}
                      onChange={(e) => setProjectForm((f) => ({ ...f, published: e.target.checked }))}
                    />
                    <span>Published on live portfolio</span>
                  </label>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 }}>
                    <input
                      type="checkbox"
                      checked={projectForm.featured !== false}
                      onChange={(e) => setProjectForm((f) => ({ ...f, featured: e.target.checked }))}
                    />
                    <span>Featured on home page</span>
                  </label>
                </div>

                <button type="submit" className="btn btn-primary">
                  <Plus size={15} />
                  <span>{editingProjectId ? 'Save Project Changes' : 'Create Project'}</span>
                </button>
              </div>
            </form>

            <div style={{ display: 'grid', gap: '0.9rem' }}>
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="admin-card"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img
                      src={p.coverImage}
                      alt={p.title}
                      style={{ width: 84, height: 56, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border-subtle)' }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--text-navy)' }}>{p.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {p.category} · {p.year} · {(p.images?.length || 1)} images · Order #{p.order} · {p.published ? 'Published' : 'Draft'}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => startEditProject(p)}>
                      Edit
                    </button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteProject(p.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILLS TAB */}
        {tab === 'skills' && (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <form className="admin-card form-grid" onSubmit={handleSaveSkill}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-navy)' }}>
                {editingSkillId ? 'Edit Skill' : 'Add Skill'}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="field">
                  <label>Skill Name</label>
                  <input className="input" required value={skillForm.name} onChange={(e) => setSkillForm((s) => ({ ...s, name: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Category</label>
                  <input className="input" value={skillForm.category} onChange={(e) => setSkillForm((s) => ({ ...s, category: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Mastery (10-100)</label>
                  <input type="number" min="10" max="100" className="input" value={skillForm.level} onChange={(e) => setSkillForm((s) => ({ ...s, level: Number(e.target.value) }))} />
                </div>
              </div>
              <div className="field">
                <label>Summary</label>
                <input className="input" value={skillForm.summary} onChange={(e) => setSkillForm((s) => ({ ...s, summary: e.target.value }))} />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary">
                  {editingSkillId ? 'Update Skill' : 'Add Skill'}
                </button>
                {editingSkillId && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setEditingSkillId(null);
                      setSkillForm(EMPTY_SKILL);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="skills-grid">
              {skills.map((s) => (
                <div key={s.id} className="admin-card" style={{ display: 'grid', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--brand-blue)' }}>{s.category}</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-navy)' }}>{s.level}%</span>
                  </div>
                  <strong style={{ color: 'var(--text-navy)' }}>{s.name}</strong>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{s.summary}</p>
                  <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        setEditingSkillId(s.id);
                        setSkillForm(s);
                      }}
                    >
                      Edit
                    </button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteSkill(s.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {tab === 'experience' && (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <form className="admin-card form-grid" onSubmit={handleSaveExperience}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-navy)' }}>
                {editingExpId ? 'Edit Experience' : 'Add Experience Milestone'}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="field">
                  <label>Period</label>
                  <input className="input" value={expForm.period} onChange={(e) => setExpForm((x) => ({ ...x, period: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Role</label>
                  <input className="input" required value={expForm.role} onChange={(e) => setExpForm((x) => ({ ...x, role: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Company</label>
                  <input className="input" required value={expForm.company} onChange={(e) => setExpForm((x) => ({ ...x, company: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Location</label>
                  <input className="input" value={expForm.location} onChange={(e) => setExpForm((x) => ({ ...x, location: e.target.value }))} />
                </div>
              </div>
              <div className="field">
                <label>Description</label>
                <textarea className="textarea" value={expForm.description} onChange={(e) => setExpForm((x) => ({ ...x, description: e.target.value }))} />
              </div>
              <div className="field">
                <label>Highlights (one per line)</label>
                <textarea className="textarea" value={expForm.highlights} onChange={(e) => setExpForm((x) => ({ ...x, highlights: e.target.value }))} />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary">
                  {editingExpId ? 'Update Milestone' : 'Add Milestone'}
                </button>
                {editingExpId && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setEditingExpId(null);
                      setExpForm(EMPTY_EXP);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div style={{ display: 'grid', gap: '0.9rem' }}>
              {experiences.map((exp) => (
                <div key={exp.id} className="admin-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-blue)' }}>{exp.period} · {exp.location}</div>
                    <strong style={{ color: 'var(--text-navy)' }}>{exp.role} — {exp.company}</strong>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        setEditingExpId(exp.id);
                        setExpForm({
                          ...exp,
                          highlights: (exp.highlights || []).join('\n'),
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteExperience(exp.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INBOX TAB */}
        {tab === 'messages' && (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {messages.length === 0 ? (
              <div className="admin-card" style={{ color: 'var(--text-secondary)' }}>
                Inbox is empty. Contact form submissions appear here.
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className="admin-card"
                  style={{ borderColor: m.read ? 'var(--border-subtle)' : 'var(--brand-blue)' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                    <div>
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, color: m.read ? 'var(--text-muted)' : 'var(--brand-blue)' }}>
                        {m.read ? 'READ' : 'NEW MESSAGE'} · {new Date(m.createdAt).toLocaleString()}
                      </span>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-navy)', marginTop: 4 }}>
                        {m.subject}
                      </h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        From: {m.name} ({m.email})
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleToggleRead(m)}>
                        {m.read ? 'Mark Unread' : 'Mark Read'}
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteMessage(m.id)}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <p style={{ marginTop: '0.85rem', color: 'var(--text-primary)' }}>{m.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* SECURITY TAB */}
        {tab === 'security' && (
          <form className="admin-card form-grid" style={{ maxWidth: 480 }} onSubmit={handlePasswordUpdate}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-navy)' }}>Change CMS Password</h2>
            <div className="field">
              <label>Current Password</label>
              <input
                type="password"
                className="input"
                required
                value={pwForm.currentPassword}
                onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
              />
            </div>
            <div className="field">
              <label>New Password (min 6 chars)</label>
              <input
                type="password"
                className="input"
                required
                minLength={6}
                value={pwForm.newPassword}
                onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Update Password
            </button>
          </form>
        )}
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
