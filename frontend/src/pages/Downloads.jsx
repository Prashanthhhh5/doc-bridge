import { useState, useEffect } from 'react';
import { Download, Clock, BookOpen, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function Downloads() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosClient.get('/users/downloads')
      .then(({ data }) => setLogs(data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load download history'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader" />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="downloads-page page-transition">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Link to="/dashboard" className="btn btn-secondary"><ArrowLeft size={18} /> Dashboard</Link>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Download size={24} color="#f9a8d4" /> Download History
        </h1>
      </div>

      {logs.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <Download size={48} color="#334155" />
          <p style={{ color: 'var(--text-muted)', margin: '1rem 0' }}>You haven't downloaded anything yet.</p>
          <Link to="/materials" className="btn btn-primary">
            <BookOpen size={18} /> Browse Materials
          </Link>
        </div>
      ) : (
        <>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            {logs.length} file{logs.length !== 1 ? 's' : ''} downloaded
          </p>
          <div className="dash-list">
            {logs.map((d) => (
              <div key={d._id} className="dash-list-item glass-panel download-log-item">
                <div className="download-log-icon">
                  <Download size={20} color="#f9a8d4" />
                </div>
                <div className="download-log-info">
                  <p className="dash-list-title">{d.materialTitle || 'Unknown Material'}</p>
                  <p className="dash-list-meta">
                    <BookOpen size={12} /> {d.materialSubject || '—'}
                    &nbsp;·&nbsp;
                    <Clock size={12} /> {new Date(d.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
