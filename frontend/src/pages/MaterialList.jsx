import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, User, ArrowRight, BookOpen, Trash2, Search } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import { useUser } from '../context/UserContext';
import { isOwner } from '../utils/userUtils';

const MaterialList = () => {
  const { currentUser } = useUser();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const { data } = await axiosClient.get('/materials');
        setMaterials(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching materials');
      } finally {
        setLoading(false);
      }
    };

    fetchMaterials();
  }, []);

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const filteredMaterials = materials.filter((material) => {
    if (!normalizedSearchTerm) {
      return true;
    }

    const searchableText = [
      material.title,
      material.subject,
      material.description,
      material.uploadedBy,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedSearchTerm);
  });

  const handleDelete = async (materialId) => {
    const confirmed = window.confirm('Remove this material? This action cannot be undone.');
    if (!confirmed || !currentUser) {
      return;
    }

    try {
      setDeletingId(materialId);
      await axiosClient.delete(`/materials/${materialId}`, {
        headers: {
          'x-user-name': currentUser.name,
        },
      });

      setMaterials((currentMaterials) =>
        currentMaterials.filter((material) => material._id !== materialId)
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting material');
    } finally {
      setDeletingId('');
    }
  };

  if (loading) return <div className="loader"></div>;

  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="page-transition">
      <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <BookOpen size={24} color="#6366f1" />
        Available Study Materials
      </h2>

      <div className="materials-toolbar glass-panel">
        <div className="search-input-wrap">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search by title, subject, description, or uploader"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <p className="search-summary">
          Showing {filteredMaterials.length} of {materials.length} materials
        </p>
      </div>
      
      {materials.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>
            No materials have been uploaded yet.
          </p>
          <Link to="/upload" className="btn btn-primary">
            Be the first to upload!
          </Link>
        </div>
      ) : filteredMaterials.length === 0 ? (
        <div className="glass-panel search-empty-state">
          <p>No materials matched "{searchTerm}".</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSearchTerm('')}
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="material-grid">
          {filteredMaterials.map((material) => (
            <div key={material._id} className="material-card glass-panel">
              <span className="material-badge">{material.subject}</span>
              <h3 className="material-title">{material.title}</h3>
              
              <div className="material-meta">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <User size={16} /> <span>{material.uploadedBy}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileText size={16} /> <span>{new Date(material.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <Link
                to={`/materials/${material._id}`}
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                View Details <ArrowRight size={16} />
              </Link>

              {isOwner(currentUser?.name, material.uploadedBy) && (
                <button
                  type="button"
                  className="btn btn-danger"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '0.75rem' }}
                  onClick={() => handleDelete(material._id)}
                  disabled={deletingId === material._id}
                >
                  <Trash2 size={16} />
                  {deletingId === material._id ? 'Removing...' : 'Delete Material'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MaterialList;
