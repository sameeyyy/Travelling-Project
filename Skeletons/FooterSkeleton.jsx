import "../Skeletons/skeletonStyling/footerSkeleton.css";

function FooterSkeleton() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h2 className="skeleton skeleton-logo"></h2>
          <p className="skeleton skeleton-paragraph"></p>
        </div>

        <div className="footer-links">
          <h4 className="skeleton skeleton-small"></h4>
          <ul>
            {[1, 2, 3, 4].map((item) => (
              <li key={item}>
                <span className="skeleton skeleton-link"></span>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h4 className="skeleton skeleton-small"></h4>
          {[1, 2, 3].map((item) => (
            <p className="skeleton skeleton-line" key={item}></p>
          ))}
        </div>
        <div className="footer-social">
          <h4 className="skeleton skeleton-small"></h4>

          <div className="social-icons">
            {[1, 2, 3, 4].map((item) => (
              <span className="skeleton skeleton-icon" key={item}></span>
            ))}
          </div>

          <h4 className="skeleton skeleton-small"></h4>

          <div className="newsletter">
            <span className="skeleton skeleton-input"></span>
            <span className="skeleton skeleton-button"></span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="skeleton skeleton-footer-text"></p>

        <div className="footer-legal">
          {[1, 2, 3].map((item) => (
            <span className="skeleton skeleton-link" key={item}></span>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default FooterSkeleton;
