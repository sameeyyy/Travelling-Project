import "../Css Styling/about.css";
import AboutSkeleton from "../Skeletons/AboutSkeleton";
import team1 from "../src/assets/team1.jpg";
import team2 from "../src/assets/team2.jpg";
import team3 from "../src/assets/team3.jpg";
import { useState, useEffect } from "react";

function AboutUs() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return <AboutSkeleton />;
  }
  return (
    <section className="about-us">
      <div className="about-hero">
        <h1>About Wanderlust Travels</h1>
        <p>
          Making your dream destinations a reality ✈️ Explore, Discover,
          Experience.
        </p>
      </div>

      <div className="about-story">
        <h2>Our Story</h2>
        <p>
          Wanderlust Travels was founded with a mission to make every journey
          unforgettable. From exotic beaches to breathtaking mountains, we
          curate the best travel experiences to suit adventurers, families, and
          couples alike. Our team ensures that every detail is taken care of,
          leaving you free to explore and create memories.
        </p>
      </div>

      <div className="about-mission">
        <h2>Our Mission</h2>
        <p>
          To provide seamless, safe, and memorable travel experiences for all
          our clients, connecting people to the world’s most beautiful
          destinations with passion and care.
        </p>
      </div>

      <div className="about-team">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src={team1} alt="Team Member 1" />
            <h3>Sarah Lee</h3>
            <p>Founder & CEO</p>
          </div>
          <div className="team-member">
            <img src={team2} alt="Team Member 2" />
            <h3>James Smith</h3>
            <p>Travel Consultant</p>
          </div>
          <div className="team-member">
            <img src={team3} alt="Team Member 3" />
            <h3>Emily Davis</h3>
            <p>Tour Coordinator</p>
          </div>
        </div>
      </div>

      <div className="about">
        <h2>Ready for your next adventure?</h2>
        <button>Explore Destinations</button>
      </div>
    </section>
  );
}

export default AboutUs;
