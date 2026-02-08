import "../Skeletons/skeletonStyling/navbarSkeleton.css";
function NavbarSkeleton() {
  return (
    <nav className="navbar-skeleton">
      <div className="logo-skeleton skeleton"></div>
      <div className="navbar-links-skeleton">
        <ul>
          <li className="skeleton"></li>
          <li className="skeleton"></li>
          <li className="skeleton"></li>
          <li className="skeleton"></li>
          <li className="skeleton"></li>
        </ul>
      </div>
    </nav>
  );
}

export default NavbarSkeleton;
