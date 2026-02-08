import travelLogo from "../src/assets/travel logo.jpg";
import { Link } from "react-router-dom";
import "../css styling/navBar.css";
import { useState, useEffect } from "react";
import NavbarSkeleton from "../Skeletons/NavbarSkeleton";

function Navbar() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return <NavbarSkeleton />;
  }
  return (
    <nav className="navbar">
      <img src={travelLogo} alt="Travel Logo" />

      <div className="navbar-section">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/packages">Packages / Tours</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
