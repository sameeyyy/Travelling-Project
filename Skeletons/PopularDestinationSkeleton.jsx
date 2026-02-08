import "../Skeletons/skeletonStyling/popularDestination.css"

function PopularDestinationsSkeleton() {
  return (
    <section className="popular">
      <h2 className="skeleton skeleton-title"></h2>
      <p className="skeleton skeleton-text"></p>

      <div className="popular-grid">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div className="popular-card skeleton-card" key={item}>
            <div className="skeleton skeleton-image"></div>
            <div className="popular-overlay">
              <h3 className="skeleton skeleton-small"></h3>
              <span className="skeleton skeleton-xsmall"></span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularDestinationsSkeleton;
