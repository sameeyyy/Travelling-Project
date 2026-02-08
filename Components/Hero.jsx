import "../Css Styling/hero.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import HeroSkeleton from "../Skeletons/HeroSkeleton";
import video from "../src/assets/aeroplane.mp4";

function Hero() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return <HeroSkeleton />;
  }
  return (
    <section className="hero">
      <video src={video} autoPlay loop muted playsInline></video>
      <div className="hero-content">
        <h1>Explore the World With Confidence</h1>
        <p>
          Discover amazing destinations and enjoy unforgettable travel
          experiences tailored just for you.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Travel with us!</button>
          <Link className="secondary-btn" to="/packages">
            View Packages
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
