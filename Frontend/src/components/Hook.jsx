import React, { useState, useEffect } from 'react';
import "./styles/hook.css";
import "./styles/hero.css";
import hero1 from "../asset/rename.png";
import hero2 from "../asset/suv.png";
import hero3 from "../asset/lam.png";
import { Link } from "react-router-dom";

const images = [hero1,hero2,hero3
];

const Hook = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 6000); // Change every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      {images.map((img, index) => (
        <div
          key={index}
          className={`hero-bg ${index === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

<div class="hero-content">
<p className="preposition">Experiencine comfort and security on your next Trip</p>
<p className="tagline">Find the perfect car for your trip- quick, easy and budget friendly</p><br></br>
<Link to= "/signup" className=" btn cta" style={{padding:"10px", borderRadius: "24px"}}>Start Your Journey</Link>
    </div>
    </section>
  );
};

export default Hook;
