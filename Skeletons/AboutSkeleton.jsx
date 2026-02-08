import "../Skeletons/skeletonStyling/aboutSkeleton.css";

function AboutSkeleton() {
  return (
    <section className="about-us">
      <div className="about-hero skeleton">
        <div className="skeleton-text title"></div>
        <div className="skeleton-text subtitle"></div>
      </div>

      <div className="about-story skeleton">
        <div className="skeleton-text section-title"></div>
        <div className="skeleton-text paragraph"></div>
        <div className="skeleton-text paragraph"></div>
      </div>

      <div className="about-mission skeleton">
        <div className="skeleton-text section-title"></div>
        <div className="skeleton-text paragraph"></div>
      </div>

      <div className="about-team skeleton">
        <div className="skeleton-text section-title"></div>
        <div className="team-grid">
          <div className="team-member">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-text member-name"></div>
            <div className="skeleton-text member-role"></div>
          </div>
          <div className="team-member">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-text member-name"></div>
            <div className="skeleton-text member-role"></div>
          </div>
          <div className="team-member">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-text member-name"></div>
            <div className="skeleton-text member-role"></div>
          </div>
        </div>
      </div>

      <div className="about skeleton">
        <div className="skeleton-text cta-title"></div>
        <div className="skeleton-button"></div>
      </div>
    </section>
  );
}

export default AboutSkeleton;
