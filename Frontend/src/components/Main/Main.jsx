import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import "../styles/main.css";

export default function Main() {
  const [cars, setCars] = useState([]);             // All cars from DB
  const [filteredCars, setFilteredCars] = useState([]); // Cars to display
  const [searchTerm, setSearchTerm] = useState(""); // For search input

  // ===== 1️⃣ Fetch cars from backend when component mounts =====
  useEffect(() => {
    fetch("http://localhost:3000/api/cars/view")  // your Express endpoint
      .then((res) => res.json())
      .then((data) => {
        setCars(data);
        setFilteredCars(data); // default: show all cars
      })
      .catch((err) => console.error("Error fetching cars:", err));
  }, []);

  // ===== 2️⃣ Lazy content animation (your original code) =====
  useEffect(() => {
    const lazyContents = document.querySelectorAll(".lazy-content");

    function handleIntersection(entries, observer) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    }

    const options = { rootMargin: "0px", threshold: 0.4 };
    const observer = new IntersectionObserver(handleIntersection, options);
    lazyContents.forEach((lazyContent) => observer.observe(lazyContent));
    return () => observer.disconnect();
  }, [filteredCars]); // re-run when filteredCars change so animation works

  // ===== 3️⃣ Handle category filter =====
  const handleCategoryClick = (brand) => {
    if (brand === "All") {
      setFilteredCars(cars);
    } else {
      const filtered = cars.filter(
        (car) => car.brand.toLowerCase() === brand.toLowerCase()
      );
      setFilteredCars(filtered);
    }
  };

  // ===== 4️⃣ Handle search =====
  const handleSearch = () => {
    const results = cars.filter((car) =>
      `${car.brand} ${car.model}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    setFilteredCars(results);
  };

  return (
    <div className="main-container">
      {/* Search input and button */}
      <section className="search-section">
        <input
          type="text"
          id="search-input"
          placeholder="Search for Cars..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button id="search-btn" onClick={handleSearch}>
          Search
        </button>
      </section>

      {/* Category section */}
      <section className="categories">
        {["Benz", "Toyota", "Nissan", "Audi", "BMW", "All"].map((brand) => (
          <button
            key={brand}
            className="category-btn"
            onClick={() => handleCategoryClick(brand)}
          >
            {brand}
          </button>
        ))}
      </section>

      {/* Car listing container */}
      <div className="product-container">
        {filteredCars.length > 0 ? (
          filteredCars.map((car) => (
            <div className="product-card lazy-content" key={car._id}>
              <img src={car.featured_image} alt={`${car.brand} ${car.modelYear}`} />
              <h3>{car.brand}</h3>
              <h3>NGN {car.pricePerDay}/day</h3>
              <Link to={`/inspect/${car._id}`} style={{textDecoration:"none"}}>
              <button className="book-btn">Add to Booking</button></Link>
            </div>
          ))
        ) : (
          <p>No cars found.</p>
        )}
      </div>
    </div>
  );
}
