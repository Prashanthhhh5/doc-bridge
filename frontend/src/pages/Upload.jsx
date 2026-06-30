import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload as UploadIcon, AlertCircle, FileText, X, Tag } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import { useUser } from '../context/UserContext';

const Upload = () => {
  const navigate = useNavigate();
  const { currentUser } = useUser();
  const fileInputRef = useRef();
  const [formData, setFormData] = useState({ title: '', subject: '', description: '', tags: '' });
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFile = (f) => { if (f) setFile(f); };
  const handleFileChange = (e) => handleFile(e.target.files[0]);
  const handleDrop = (e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { setError('Please select a file to upload'); return; }
    if (!currentUser) { setError('Please sign in before uploading'); return; }

    setLoading(true); setError(''); setProgress(0);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('subject', formData.subject);
    data.append('description', formData.description);
    data.append('tags', formData.tags);
    data.append('uploadedBy', currentUser.name);
    data.append('file', file);

    try {
      await axiosClient.post('/materials', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => setProgress(Math.round((e.loaded * 100) / e.total)),
      });
      navigate('/materials');
    } catch (err) {
      setError(err.response?.data?.message || 'Error uploading material');
    } finally { setLoading(false); }
  };

  return (
    <div className="form-container page-transition">
      <div className="glass-panel" style={{ padding: '2.5rem' }}>
        <h2 style={{ marginBottom: '0.25rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <UploadIcon size={24} color="#6366f1" /> Share Study Material
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          Contribute to the community by sharing your notes and resources
        </p>

        {error && <div className="error-message"><AlertCircle size={18} /> {error}</div>}

        {currentUser && (
          <div className="auth-callout">
            Uploading as <strong>{currentUser.name}</strong> ({currentUser.role})
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input type="text" id="title" name="title" className="form-control"
              value={formData.title} onChange={handleChange}
              placeholder="e.g. Data Structures Chapter 1 Notes" required />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input type="text" id="subject" name="subject" className="form-control"
              value={formData.subject} onChange={handleChange}
              placeholder="e.g. Computer Science" required />
          </div>

          <div className="form-group">
            <label htmlFor="tags"><Tag size={14} /> Tags (comma-separated)</label>
            <input type="text" id="tags" name="tags" className="form-control"
              value={formData.tags} onChange={handleChange}
              placeholder="e.g. arrays, algorithms, midterm" />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea id="description" name="description" className="form-control"
              rows="4" value={formData.description} onChange={handleChange}
              placeholder="Brief description of the material…" required />
          </div>

          {/* Drag and Drop Zone */}
          <div className="form-group">
            <label>File (PDF / Image / Doc / PPT) *</label>
            <div
              className={`dropzone ${dragOver ? 'drag-over' : ''} ${file ? 'has-file' : ''}`}
              onClick={() => fileInputRef.current.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              {file ? (
                <div className="dropzone-file">
                  <FileText size={24} color="#a5b4fc" />
                  <span>{file.name}</span>
                  <button type="button" className="dropzone-remove"
                    onClick={(e) => { e.stopPropagation(); setFile(null); }}>
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <UploadIcon size={32} color="#475569" />
                  <p>Drag &amp; drop your file here, or <span className="dropzone-link">browse</span></p>
                  <small>Max 10 MB · PDF, DOCX, PPTX, images</small>
                </>
              )}
            </div>
            <input ref={fileInputRef} type="file" style={{ display: 'none' }} onChange={handleFileChange} />
          </div>

          {/* Progress Bar */}
          {loading && (
            <div className="upload-progress-wrap">
              <div className="upload-progress-bar" style={{ width: `${progress}%` }} />
              <span className="upload-progress-label">{progress}%</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
            disabled={loading}>
            {loading ? `Uploading… ${progress}%` : <><UploadIcon size={18} /> Upload Material</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;
