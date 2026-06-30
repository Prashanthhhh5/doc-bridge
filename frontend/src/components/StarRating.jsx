import { Star } from 'lucide-react';

// Interactive star rating
export const StarRatingInput = ({ value, onChange, size = 24 }) => {
  return (
    <div className="star-input" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`star-btn ${star <= value ? 'filled' : ''}`}
          onClick={() => onChange(star)}
          aria-label={`${star} star`}
        >
          <Star size={size} fill={star <= value ? '#f9a8d4' : 'none'} color={star <= value ? '#f9a8d4' : '#475569'} />
        </button>
      ))}
    </div>
  );
};

// Display-only star rating
export const StarRatingDisplay = ({ value, size = 16 }) => {
  const rounded = Math.round(value);
  return (
    <div className="star-display" aria-label={`${value} stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          fill={star <= rounded ? '#f9a8d4' : 'none'}
          color={star <= rounded ? '#f9a8d4' : '#475569'}
        />
      ))}
    </div>
  );
};
