import { useState, useEffect } from 'react';
import { User, Mail, Edit3, Save, X, UploadCloud, Download, Star, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useUser } from '../context/UserContext';
import { StarRatingDisplay } from '../components/StarRating';

const COLORS = ['#6366f1', '#ec4899', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#f97316'];
const TABS = ['Uploads', 'Downloads', 'Reviews'];

export default function Profile() {
  const { currentUser, updateUser } = useUser();
  const [tab, setTab] = useState('Uploads');
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [avatarColor, setAvatarColor] = useState(currentUser?.avatarColor || '#6366f1');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosClient.get('/users/dashboard')
      .then(({ data }) => setData(data))
      .catch(() => setError('Failed to load profile data'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data: updated } = await axiosClient.patch('/users/profile', { bio, avatarColor });
      updateUser({ bio: updated.bio, avatarColor: updated.avatarColor });
      setEditing(false);
    } catch { setError('Failed to save profile'); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="loader" />;

  return (
    <div className="profile-page page-transition">
      {/* Header Card */}
      <div className="profile-header glass-panel">
        <div className="profile-avatar" style={{ background: editing ? avatarColor : currentUser.avatarColor }}>
          {currentUser.name.charAt(0).toUpperCase()}
        </div>

        <div className="profile-info">
          <h1 className="profile-name">{currentUser.name}</h1>
          <div className="profile-meta-row">
            <span><Mail size={14} /> {currentUser.email}</span>
            <span><User size={14} /> {currentUser.role}</span>
          </div>

          {editing ? (
            <div className="profile-edit-area">
              <textarea className="form-control" rows={3} maxLength={300}
                value={bio} onChange={(e) => setBio(e.target.value)}
                placeholder="Tell the community about yourself…" />
              <div className="color-picker-row">
                <span>Avatar color:</span>
                {COLORS.map((c) => (
                  <button key={c} type="button" className={`color-dot ${avatarColor === c ? 'selected' : ''}`}
                    style={{ background: c }} onClick={() => setAvatarColor(c)} />
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                  <Save size={16} /> {saving ? 'Saving…' : 'Save'}
                </button>
                <button className="btn btn-secondary" onClick={() => setEditing(false)}><X size={16} /> Cancel</button>
              </div>
              {error && <p className="error-message">{error}</p>}
            </div>
          ) : (
            <>
              <p className="profile-bio">{currentUser.bio || 'No bio yet.'}</p>
              <button className="btn btn-secondary" onClick={() => setEditing(true)}>
                <Edit3 size={16} /> Edit Profile
              </button>
            </>
          )}
        </div>

        {/* Stats */}
        {data && (
          <div className="profile-stats">
            <div className="profile-stat">
              <UploadCloud size={16} color="#a5b4fc" />
              <span className="gradient-text">{data.stats.totalUploads}</span>
              <small>Uploads</small>
            </div>
            <div className="profile-stat">
              <Download size={16} color="#f9a8d4" />
              <span className="gradient-text">{data.stats.totalDownloads}</span>
              <small>Downloads</small>
            </div>
            <div className="profile-stat">
              <Star size={16} color="#67e8f9" />
              <span className="gradient-text">{data.stats.avgRating ?? '—'}</span>
              <small>Avg Rating</small>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        {TABS.map((t) => (
          <button key={t} className={`profile-tab-btn ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'Uploads' && (
        <div className="material-grid">
          {data?.uploads.length === 0 ? (
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', gridColumn: '1/-1' }}>
              <p style={{ color: 'var(--text-muted)' }}>No uploads yet.</p>
              <Link to="/upload" className="btn btn-primary" style={{ marginTop: '1rem' }}>Upload your first material</Link>
            </div>
          ) : data?.uploads.map((m) => (
            <div key={m._id} className="material-card glass-panel">
              <span className="material-badge">{m.subject}</span>
              <h3 className="material-title">{m.title}</h3>
              <div className="material-meta">
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Download size={14} /> {m.downloadCount} downloads
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <FileText size={14} /> {new Date(m.createdAt).toLocaleDateString()}
                </div>
              </div>
              <Link to={`/materials/${m._id}`} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                View <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      )}

      {tab === 'Downloads' && (
        <div className="dash-list">
          {data?.downloads.length === 0 ? (
            <div className="glass-panel dash-empty"><p>No download history yet.</p></div>
          ) : data?.downloads.map((d) => (
            <div key={d._id} className="dash-list-item glass-panel">
              <div className="dash-list-left">
                <Download size={16} color="#f9a8d4" />
                <div>
                  <p className="dash-list-title">{d.materialTitle || 'Unknown'}</p>
                  <p className="dash-list-meta">{d.materialSubject} · {new Date(d.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Reviews' && (
        <div className="dash-reviews-grid">
          {data?.reviews.length === 0 ? (
            <div className="glass-panel dash-empty"><p>No reviews given yet.</p></div>
          ) : data?.reviews.map((r) => (
            <div key={r._id} className="glass-panel dash-review-card">
              <StarRatingDisplay value={r.rating} />
              <p className="dash-review-comment">"{r.comment || 'No comment'}"</p>
              <p className="dash-review-date">{new Date(r.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
