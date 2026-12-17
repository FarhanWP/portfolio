import { useRef, useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Github, Linkedin } from 'lucide-react';
import { api } from '../services/api.js';
import { useGsapContext } from '../hooks/useGsapContext.js';

export function ContactSection({ profile }) {
  const rootRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  useGsapContext(
    rootRef,
    (gsap) => {
      gsap.from('.contact-accent-line', {
        scaleX: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.contact-header-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.contact-left-panel', {
        x: -36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.contact-right-panel', {
        x: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 82%',
          once: true,
        },
      });
    },
    []
  );

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ state: 'loading', text: '' });

    try {
      await api.sendMessage(form);
      setForm({ name: '', email: '', subject: '', message: '' });
      setStatus({
        state: 'success',
        text: 'Thanks for reaching out! Muhammad Farhan received your message and will reply soon.',
      });
    } catch (err) {
      setStatus({ state: 'error', text: err.message || 'Could not send message.' });
    }
  }

  return (
    <section id="contact" ref={rootRef} className="section section-alt">
      <div className="container">
        <div className="section-header contact-header-reveal">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 className="section-title">Have a Project in Mind? Let’s Talk.</h2>
            <div className="section-title-accent contact-accent-line" />
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-panel contact-left-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--text-navy)', marginBottom: '0.65rem' }}>
                Let’s Build Something Great
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                Need a new website, a React web application, or help with your backend? Drop me a message here or reach out directly on LinkedIn.
              </p>
            </div>

            <div style={{ display: 'grid', gap: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-navy)', fontWeight: 600 }}>
                <Mail size={18} color="var(--brand-blue)" />
                <span>{profile.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                <MapPin size={18} color="var(--brand-blue)" />
                <span>{profile.location}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {profile.linkedinUrl && (
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
              )}
              {profile.githubUrl && (
                <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          <form className="form-panel contact-right-panel" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  className="input"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  className="input"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-subject">What do you need help with?</label>
                <input
                  id="contact-subject"
                  className="input"
                  placeholder="Business Website / Web App / E-Commerce"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-msg">Project Details</label>
                <textarea
                  id="contact-msg"
                  className="textarea"
                  required
                  placeholder="Share a quick overview of your idea, goals, or timeline..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>

              {status.state === 'success' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--success)', fontSize: '0.9rem', fontWeight: 600 }}>
                  <CheckCircle2 size={17} />
                  <span>{status.text}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div style={{ color: 'var(--danger)', fontSize: '0.9rem', fontWeight: 600 }}>
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status.state === 'loading'}
              >
                <Send size={15} />
                <span>{status.state === 'loading' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
