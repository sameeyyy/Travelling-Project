import "../Skeletons/skeletonStyling/packagesSkeleton.css";

function PackagesSkeleton() {
  const skeletonCards = Array(6).fill(0);

  return (
    <section className="packages">
      <div className="skeleton-text title"></div>
      <div className="skeleton-text subtitle"></div>

      <input
        className="skeleton-input"
        type="text"
        disabled
        placeholder="Search Packages..."
      />

      <div className="packages-grid">
        {skeletonCards.map((_, index) => (
          <div className="packages-card skeleton" key={index}>
            <div className="skeleton-img"></div>
            <div className="skeleton-text card-title"></div>
            <div className="skeleton-text card-desc"></div>
            <div className="skeleton-text card-duration"></div>
            <div className="skeleton-text card-price"></div>
            <div className="skeleton-button"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PackagesSkeleton;
