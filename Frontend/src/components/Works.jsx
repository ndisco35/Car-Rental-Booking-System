import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import search from "../asset/search.png";
import inspect from "../asset/inspect.png";
import pay from "../asset/pay.png";

import "./styles/work.css";
export default function Works (){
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

  const options = {
    rootMargin: "0px",
    threshold: 0.4,
  };

  const observer = new IntersectionObserver(handleIntersection, options);

  lazyContents.forEach((lazyContent) => {
    observer.observe(lazyContent);
  });

  // Optional cleanup to prevent memory leaks
  return () => observer.disconnect();
}, []);

return(
    <div className="works">
       <center>
  <h2>How it Works </h2></center>
       <div className="product-container">
      <div className="product-card lazy-content" loading="lazy">
        <img src={search} alt="Product Image" />
        <h3>Search & Select</h3>
        <p>Browse through our wide range of available cars.</p>
      </div>
    
      <div className="product-card lazy-content" loading="lazy">
        <img src={inspect} alt="Product Image" />
        <h3>Inspect & Book </h3>
        <p>View 3D images,check car details and proceed to booking.</p>
      </div>
    
      <div className="product-card lazy-content" loading="lazy">
        <img src={pay} alt="Product Image"/>
        <h3>Pay & Drive</h3>
        <p>Complete payment, get instant comfirmation and pickup your ride.</p>
      </div>
    </div>
    </div>
)


}