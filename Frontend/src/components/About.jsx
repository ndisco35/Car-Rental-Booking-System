
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import aboutphoto from "../asset/lam.png";
import "./styles/about.css";
export default function About (){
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
<section className="about-us"><center>
  <h2>About JetRide </h2></center>
      <div className="about-container">
    
             <div className="about-content lazy-content"><img src={aboutphoto}  className="car" alt="Bee Keeper"/>

          </div>
          <div className="about-content lazy-content" style={{textAalign:"justify", marginTop: "20px"}}>
           use this instruction, the EBX register must to be loaded with the starting address of
the translation table and AL must contain an index value into the table. The xlat instruction
adds contents of AL to EBX and reads the byte at the resulting address. This byte replaces
the index value in the AL register. Since the 8-bit AL register provides the index into the
translation table, the number of entries in the table is limited to 256. An application of xlat
is given in Example 4.8.
4.5 Overview of Assembly Language Instructions
This section briefly reviews some of the remaining assembly language instructions. The discussion presented here would provide sufficient exposure to the assembly language so that
you can write meaningful assembly language programs
          </div>
      </div>
  </section>
);
}