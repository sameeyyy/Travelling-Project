import "../Skeletons/skeletonStyling/contactSkeleton.css";

function ContactSkeleton() {
  return (
    <section className="contact-page">
      <div className="contact-hero skeleton">
        <div className="skeleton-text title"></div>
        <div className="skeleton-text subtitle"></div>
      </div>

      <div className="contact-container">
        <div className="contact-form skeleton">
          <div className="skeleton-text form-title"></div>
          <div className="skeleton-input"></div>
          <div className="skeleton-input"></div>
          <div className="skeleton-input"></div>
          <div className="skeleton-input"></div>
          <div className="skeleton-textarea"></div>
          <div className="skeleton-button"></div>
        </div>
        <div className="contact-info skeleton">
          <div className="skeleton-text info-title"></div>
          <div className="skeleton-map"></div>
        </div>
      </div>
    </section>
  );
}

export default ContactSkeleton;
