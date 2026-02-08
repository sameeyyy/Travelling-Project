import "../Skeletons/skeletonStyling/reviewsSkeleton.css"

function ReviewsSkeleton() {
  return (
    <section className="reviews-section">
      <div className="reviews-header">
        <h2 className="skeleton skeleton-title"></h2>
        <p className="skeleton skeleton-text"></p>
      </div>

      <div className="reviews-grid">
        {[1, 2, 3, 4].map((item) => (
          <div className="review-card skeleton-card" key={item}>
            <div className="review-top">
              <div className="review-avatar skeleton skeleton-avatar"></div>

              <div className="review-info">
                <h4 className="skeleton skeleton-small"></h4>
                <span className="skeleton skeleton-xsmall"></span>
              </div>
            </div>

            <div className="skeleton skeleton-stars"></div>

            <p className="skeleton skeleton-paragraph"></p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ReviewsSkeleton;
