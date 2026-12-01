import RatingStar from "../atoms/RatingStar";
import "../../styles/RatingSummary.css";

function RatingSummary({ rating, reviewCount }) {
  return (
    <div
      className="rating-summary"
      aria-label={`${rating} out of 5, ${reviewCount} reviews`}
    >
      <RatingStar />

      <span className="rating-summary__score">{rating.toFixed(1)}</span>

      <span className="rating-summary__count">
        ({reviewCount} reviews)
      </span>
    </div>
  );
}

export default RatingSummary;