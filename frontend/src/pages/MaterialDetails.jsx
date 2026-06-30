import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  User, Book, Calendar, Download, ArrowLeft, FileText,
  Trash2, Star, Send, MessageSquare
} from 'lucide-react';
import axiosClient from '../api/axiosClient';
import { useUser } from '../context/UserContext';
import { isOwner } from '../utils/userUtils';
import { StarRatingInput, StarRatingDisplay } from '../components/StarRating';

const MaterialDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useUser();
  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Feedback state
  const [reviews, setReviews] = useState([]);
  const [myRating, setMyRating] = useState(0);
  const [myComment, setMyComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  useEffect(() => {
    axiosClient.get(`/materials/${id}`).then(({ data }) => setMaterial(data))
      .catch((err) => setError(err.response?.data?.message || 'Error fetching material'))
      .finally(() => setLoading(false));

    axiosClient.get(`/feedback/${id}`).then(({ data }) => {
      setReviews(data);
    }).catch(() => {});
  }, [id]);

  if (loading) return <div className="loader" />;
  if (error) return <div className="error-message">{error}</div>;
  if (!material) return null;

  const previewUrl = `http://localhost:5000/uploads/${material.file}`;
  const downloadUrl = `http://localhost:5000/api/materials/${material._id}/download${currentUser ? `?user=${encodeURIComponent(currentUser.name)}` : ''}`;

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const handleDelete = async () => {
    if (!window.confirm('Remove this material? This action cannot be undone.') || !currentUser) return;
    try {
      setDeleting(true);
      await axiosClient.delete(`/materials/${id}`, { headers: { 'x-user-name': currentUser.name } });
      navigate('/materials');
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting material');
      setDeleting(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) { setReviewError('Please sign in to leave a review.'); return; }
    if (!myRating) { setReviewError('Please select a star rating.'); return; }
    setReviewLoading(true); setReviewError(''); setReviewSuccess('');
    try {
      const { data: newReview } = await axiosClient.post(`/feedback/${id}`, { rating: myRating, comment: myComment });
      setReviews((prev) => {
        const filtered = prev.filter((r) => r.userName !== currentUser.name);
        return [newReview, ...filtered];
      });
      setReviewSuccess('Review submitted!');
    } catch (err) { setReviewError(err.response?.data?.message || 'Failed to submit review'); }
    finally { setReviewLoading(false); }
  };

  return (
    <div className="details-container page-transition">
      <Link to="/materials" className="btn btn-secondary" style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back to Materials
      </Link>

      <div className="glass-panel" style={{ padding: '2.5rem' }}>
        <div className="details-header">
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            <span className="material-badge">{material.subject}</span>
            {avgRating && (
              <span className="details-rating-badge">
                <Star size={14} fill="#f9a8d4" color="#f9a8d4" />
                {avgRating} ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
              </span>
            )}
            <span className="details-download-badge">
              <Download size={14} /> {material.downloadCount || 0} downloads
            </span>
          </div>
          <h1 className="details-title">{material.title}</h1>

          {material.tags?.length > 0 && (
            <div className="tag-row" style={{ margin: '0.75rem 0' }}>
              {material.tags.map((t) => <span key={t} className="tag-chip">#{t}</span>)}
            </div>
          )}

          <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={18} /> <span>{material.uploadedBy}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} /> <span>{new Date(material.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="details-body">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FileText size={20} color="#ec4899" /> Description
          </h3>
          <p style={{ whiteSpace: 'pre-line' }}>{material.description}</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <a href={previewUrl} target="_blank" rel="noopener noreferrer"
            className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
            <Book size={18} /> Preview File
          </a>
          <a href={downloadUrl} className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
            <Download size={18} /> Download
          </a>
        </div>

        {isOwner(currentUser?.name, material.uploadedBy) && (
          <button type="button" className="btn btn-danger"
            style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
            onClick={handleDelete} disabled={deleting}>
            <Trash2 size={18} />
            {deleting ? 'Removing…' : 'Delete Material'}
          </button>
        )}
      </div>

      {/* ── FEEDBACK SECTION ── */}
      <div className="feedback-section">
        <h2 className="feedback-heading">
          <MessageSquare size={22} color="#a5b4fc" />
          Reviews &amp; Ratings
          {reviews.length > 0 && (
            <span className="feedback-count-badge">{reviews.length}</span>
          )}
        </h2>

        {/* Submit Review */}
        {currentUser ? (
          <form onSubmit={handleReviewSubmit} className="feedback-form glass-panel">
            <h3>Leave a Review</h3>
            <StarRatingInput value={myRating} onChange={setMyRating} size={28} />
            <textarea className="form-control" rows={3} placeholder="Share your thoughts (optional)…"
              value={myComment} onChange={(e) => setMyComment(e.target.value)} maxLength={500} />
            {reviewError && <p className="error-message">{reviewError}</p>}
            {reviewSuccess && <p className="success-message">{reviewSuccess}</p>}
            <button type="submit" className="btn btn-primary" disabled={reviewLoading}>
              <Send size={16} /> {reviewLoading ? 'Submitting…' : 'Submit Review'}
            </button>
          </form>
        ) : (
          <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', marginBottom: '1.5rem' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              <Link to="/login" className="auth-link">Sign in</Link> to leave a review.
            </p>
          </div>
        )}

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <Star size={36} color="#334155" />
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>No reviews yet. Be the first!</p>
          </div>
        ) : (
          <div className="reviews-list">
            {reviews.map((r) => (
              <div key={r._id} className="review-card glass-panel">
                <div className="review-header">
                  <div className="review-avatar" style={{ background: '#6366f1' }}>
                    {r.userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="review-author">{r.userName}</p>
                    <p className="review-date">{new Date(r.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div style={{ marginLeft: 'auto' }}>
                    <StarRatingDisplay value={r.rating} />
                  </div>
                </div>
                {r.comment && <p className="review-comment">"{r.comment}"</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MaterialDetails;
