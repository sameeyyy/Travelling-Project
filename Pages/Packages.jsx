import packagesdata from "../js/packagesData";
import "../Css Styling/packages.css";
import { useState, useEffect } from "react";
import PackagesSkeleton from "../Skeletons/PackagesSkeleton";
import { useLocation } from "react-router-dom";

function Packages() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [filteredPackages, setFilteredPackages] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const location = useLocation();
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const categoryFromURL = query.get("category") || "All";
    setActiveCategory(categoryFromURL);
  }, [location.search]);
  //
  useEffect(() => {
    let filtered = packagesdata;
    if (activeCategory != "All") {
      filtered = filtered.filter((pkg) => pkg.category === activeCategory);
    }
    if (search) {
      filtered = filtered.filter((pkg) =>
        pkg.title.toLowerCase().includes(search.toLowerCase()),
      );
    }
    setFilteredPackages(filtered);
  }, [activeCategory, search]);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return <PackagesSkeleton />;
  }

  return (
    <section className="packages">
      <h2>Choose Category</h2>
      <h1>Our Travel Packages</h1>
      <p>Choose your next adventure from our curated tours</p>
      <div className="home-categories">
        {["All", "Budget", "Luxury", "Honeymoon", "Family"].map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder="Search Packages..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="packages-grid">
        {filteredPackages.map((pkg, index) => (
          <div className="packages-card" key={index}>
            <img src={pkg.image} alt={pkg.title} />
            <h3>{pkg.title}</h3>
            <p>{pkg.description}</p>
            <h5 className="duration">{pkg.duration}</h5>
            <h4 className="price">{pkg.price}</h4>
            <button>Book Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Packages;
