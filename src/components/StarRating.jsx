import { FaStar } from 'react-icons/fa';

const STAR_VALUES = [1, 2, 3, 4, 5];

const StarRating = ({ value = 0, onChange, size = 16 }) => (
  <span
    className="star-rating"
    role={onChange ? 'radiogroup' : 'img'}
    aria-label={`${value} trên 5 sao`}
  >
    {STAR_VALUES.map((star) => {
      const isActive = star <= Math.round(value);
      const icon = (
        <FaStar size={size} className={isActive ? 'star-active' : 'star-inactive'} aria-hidden="true" />
      );

      return onChange ? (
        <button
          key={star}
          type="button"
          className="star-button"
          role="radio"
          aria-checked={star === value}
          aria-label={`${star} sao`}
          onClick={() => onChange(star)}
        >
          {icon}
        </button>
      ) : (
        <span key={star}>{icon}</span>
      );
    })}
  </span>
);

export default StarRating;
