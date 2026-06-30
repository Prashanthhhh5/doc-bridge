import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  UploadCloud, BookOpen, Download, Star, TrendingUp,
  FileText, Clock, ArrowRight, Zap, Search
} from 'lucide-react';
import axiosClient from '../api/axiosClient';
import { useUser } from '../context/UserContext';
import { StarRatingDisplay } from '../components/StarRating';

export default function Dashboard() {
  const { currentUser } = useUser();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosClient.get('/users/dashboard')
      .then(({ data }) => setData(data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader" />;
  if (error) return <div className="error-message">{error}</div>;

  const { stats, uploads, downloads, reviews } = data;

  return (
    <div className="dashboard-page page-transition">
      {/* Welcome */}
      <div className="dashboard-welcome glass-panel">
        <div className="dashboard-avatar" style={{ background: currentUser.avatarColor }}>
          {currentUser.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="dashboard-greeting">Welcome back, <span className="gradient-text">{currentUser.name}</span> 👋</h1>
          <p className="dashboard-role">{currentUser.role} · {currentUser.email}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="dash-stats-grid">
        <div className="dash-stat glass-panel">
          <div className="dash-stat-icon" style={{ background: 'rgba(99,102,241,0.15)' }}>
            <UploadCloud size={22} color="#a5b4fc" />
          </div>
          <div>
            <p className="dash-stat-value">{stats.totalUploads}</p>
            <p className="dash-stat-label">Uploads</p>
          </div>
        </div>
        <div className="dash-stat glass-panel">
          <div className="dash-stat-icon" style={{ background: 'rgba(236,72,153,0.15)' }}>
            <Download size={22} color="#f9a8d4" />
          </div>
          <div>
            <p className="dash-stat-value">{stats.totalDownloads}</p>
            <p className="dash-stat-label">Total Downloads</p>
          </div>
        </div>
        <div className="dash-stat glass-panel">
          <div className="dash-stat-icon" style={{ background: 'rgba(34,211,238,0.15)' }}>
            <Star size={22} color="#67e8f9" />
          </div>
          <div>
            <p className="dash-stat-value">{stats.avgRating ?? '—'}</p>
            <p className="dash-stat-label">Avg Rating Received</p>
          </div>
        </div>
        <div className="dash-stat glass-panel">
          <div className="dash-stat-icon" style={{ background: 'rgba(16,185,129,0.15)' }}>
            <TrendingUp size={22} color="#6ee7b7" />
          </div>
          <div>
            <p className="dash-stat-value">{downloads.length}</p>
            <p className="dash-stat-label">Files Downloaded</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dash-actions-row">
        <h2 className="dash-section-title"><Zap size={18} /> Quick Actions</h2>
        <div className="dash-actions-grid">
          <Link to="/upload" className="dash-action glass-panel" id="dash-upload">
            <UploadCloud size={28} color="#a5b4fc" />
            <span>Upload Material</span>
          </Link>
          <Link to="/materials" className="dash-action glass-panel" id="dash-browse">
            <BookOpen size={28} color="#f9a8d4" />
            <span>Browse Materials</span>
          </Link>
          <Link to="/search" className="dash-action glass-panel" id="dash-search">
            <Search size={28} color="#67e8f9" />
            <span>Search</span>
          </Link>
          <Link to="/profile" className="dash-action glass-panel" id="dash-profile">
            <FileText size={28} color="#6ee7b7" />
            <span>My Profile</span>
          </Link>
        </div>
      </div>

      <div className="dash-two-col">
        {/* Recent Uploads */}
        <div className="dash-panel">
          <h2 className="dash-section-title"><UploadCloud size={18} /> My Uploads</h2>
          {uploads.length === 0 ? (
            <div className="glass-panel dash-empty">
              <p>No uploads yet.</p>
              <Link to="/upload" className="btn btn-primary">Upload your first material</Link>
            </div>
          ) : (
            <div className="dash-list">
              {uploads.slice(0, 5).map((m) => (
                <Link to={`/materials/${m._id}`} key={m._id} className="dash-list-item glass-panel">
                  <div className="dash-list-left">
                    <FileText size={16} color="#a5b4fc" />
                    <div>
                      <p className="dash-list-title">{m.title}</p>
                      <p className="dash-list-meta">{m.subject} · {m.downloadCount} downloads</p>
                    </div>
                  </div>
                  <ArrowRight size={16} color="#475569" />
                </Link>
              ))}
              {uploads.length > 5 && (
                <Link to="/profile" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                  View all {uploads.length} uploads
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Recent Downloads */}
        <div className="dash-panel">
          <h2 className="dash-section-title"><Download size={18} /> Recent Downloads</h2>
          {downloads.length === 0 ? (
            <div className="glass-panel dash-empty">
              <p>No downloads yet.</p>
              <Link to="/materials" className="btn btn-primary">Explore materials</Link>
            </div>
          ) : (
            <div className="dash-list">
              {downloads.slice(0, 5).map((d) => (
                <div key={d._id} className="dash-list-item glass-panel">
                  <div className="dash-list-left">
                    <Clock size={16} color="#f9a8d4" />
                    <div>
                      <p className="dash-list-title">{d.materialTitle || 'Unknown Material'}</p>
                      <p className="dash-list-meta">{d.materialSubject} · {new Date(d.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
              {downloads.length > 5 && (
                <Link to="/downloads" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                  View full history
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Recent Reviews Given */}
      {reviews.length > 0 && (
        <div className="dash-panel">
          <h2 className="dash-section-title"><Star size={18} /> My Recent Reviews</h2>
          <div className="dash-reviews-grid">
            {reviews.slice(0, 3).map((r) => (
              <div key={r._id} className="glass-panel dash-review-card">
                <StarRatingDisplay value={r.rating} />
                <p className="dash-review-comment">"{r.comment || 'No comment'}"</p>
                <p className="dash-review-date">{new Date(r.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
