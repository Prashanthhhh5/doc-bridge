import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, BookOpen, Eye, EyeOff } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import { useUser } from '../context/UserContext';

const ROLES = ['student', 'teacher'];

export default function Register() {
  const navigate = useNavigate();
  const { signIn } = useUser();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const { data } = await axiosClient.post('/auth/register', form);
      signIn(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page page-transition">
      <div className="auth-card glass-panel">
        <div className="auth-card-header">
          <BookOpen size={36} color="#6366f1" />
          <h1 className="auth-title">Join DocBridge</h1>
          <p className="auth-subtitle">Create your free student account</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form-body">
          <div className="form-group">
            <label htmlFor="reg-name">Full Name</label>
            <div className="input-icon-wrap">
              <User size={18} className="input-icon" />
              <input id="reg-name" type="text" className="form-control input-with-icon"
                placeholder="Your full name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="reg-email">Email</label>
            <div className="input-icon-wrap">
              <Mail size={18} className="input-icon" />
              <input id="reg-email" type="email" className="form-control input-with-icon"
                placeholder="you@university.edu" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="reg-password">Password</label>
            <div className="input-icon-wrap">
              <Lock size={18} className="input-icon" />
              <input id="reg-password" type={showPw ? 'text' : 'password'}
                className="form-control input-with-icon input-with-icon-right"
                placeholder="Min. 6 characters" value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
              <button type="button" className="input-icon-right" onClick={() => setShowPw(!showPw)}>
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>I am a…</label>
            <div className="role-selector">
              {ROLES.map((r) => (
                <button key={r} type="button"
                  className={`role-btn ${form.role === r ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, role: r })}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg"
            style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            {loading ? 'Creating account…' : <><UserPlus size={18} /> Create Account</>}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
