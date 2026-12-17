import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { BrandLogo } from '../components/BrandLogo.jsx';

export function AdminLoginPage() {
  const { admin, loading, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && admin) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Sign in failed.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem 0' }}>
      <div className="admin-card" style={{ width: 'min(440px, 100%)', padding: '2rem' }}>
        <Link to="/" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: '1.25rem' }}>
          <ArrowLeft size={15} />
          <span>Back to Muhammad Farhan Portfolio</span>
        </Link>

        <div style={{ marginBottom: 10 }}>
          <BrandLogo showTagline />
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
          Sign in to upload your hero photo, edit your bio, manage portfolio projects, and read client messages.
        </p>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="field">
            <label htmlFor="admin-email">Admin Email</label>
            <input
              id="admin-email"
              type="email"
              className="input"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              className="input"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div style={{ color: 'var(--danger)', fontSize: '0.88rem', fontWeight: 600 }}>{error}</div>}

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <Lock size={15} />
            <span>{submitting ? 'Signing in...' : 'Sign In to CMS'}</span>
          </button>
        </form>

      </div>
    </div>
  );
}
