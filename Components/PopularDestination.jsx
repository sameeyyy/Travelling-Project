import popularDestinations from "../js/popularDestination";
import "../Css Styling/popularDestination.css";
import PopularDestinationsSkeleton from "../Skeletons/PopularDestinationSkeleton";
import { useEffect,useState } from "react";

function PopularDestinations() {
    const [loading, setLoading] = useState(true);
      useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); 

    return () => clearTimeout(timer);
  }, []);
    if (loading) {
    return <PopularDestinationsSkeleton />;
  }
  return (
    <section className="popular">
      <h2>Popular Destinations</h2>
      <p>Top places loved by travelers worldwide</p>

      <div className="popular-grid">
        {popularDestinations.map((place, index) => (
          <div className="popular-card" key={index}>
            <img src={place.image} alt={place.name} />
            <div className="popular-overlay">
              <h3>{place.name}</h3>
              <span>{place.tagline}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularDestinations;
