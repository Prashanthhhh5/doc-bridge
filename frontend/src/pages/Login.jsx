import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Mail, Lock, BookOpen, Eye, EyeOff } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import { useUser } from '../context/UserContext';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useUser();
  const from = location.state?.from?.pathname || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const { data } = await axiosClient.post('/auth/login', form);
      signIn(data);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page page-transition">
      <div className="auth-card glass-panel">
        <div className="auth-card-header">
          <BookOpen size={36} color="#6366f1" />
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to your DocBridge account</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form-body">
          <div className="form-group">
            <label htmlFor="login-email">Email address</label>
            <div className="input-icon-wrap">
              <Mail size={18} className="input-icon" />
              <input id="login-email" type="email" className="form-control input-with-icon"
                placeholder="you@university.edu" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <div className="input-icon-wrap">
              <Lock size={18} className="input-icon" />
              <input id="login-password" type={showPw ? 'text' : 'password'}
                className="form-control input-with-icon input-with-icon-right"
                placeholder="Your password" value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              <button type="button" className="input-icon-right" onClick={() => setShowPw(!showPw)}>
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            {loading ? 'Signing in…' : <><LogIn size={18} /> Sign In</>}
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="auth-link">Create one free</Link>
        </p>
      </div>
    </div>
  );
}
