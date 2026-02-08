import reviewsData from "../js/reviewesData";
import "../Css Styling/review.css";
import { useEffect,useState } from "react";
import ReviewsSkeleton from "../Skeletons/ReviewsSkeleton"

function Reviews() {
    const [loading, setLoading] = useState(true);
      useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); 

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <ReviewsSkeleton />;
  }
  return (
    <section className="reviews-section">
      <div className="reviews-header">
        <h2>What Travelers Say</h2>
        <p>Trusted reviews from real customers</p>
      </div>

      <div className="reviews-grid">
        {reviewsData.map((review, index) => (
          <div className="review-card" key={index}>
            <div className="review-top">
              <div className="review-avatar">{review.name.charAt(0)}</div>

              <div className="review-info">
                <h4>{review.name}</h4>
                <span>{review.country}</span>
              </div>
            </div>

            <div className="review-stars">{"★".repeat(review.rating)}</div>

            <p className="review-text">{review.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
