import React, { useState } from "react";
import { Link } from "react-router-dom";
//import "./styles/hero.css";
export default function Inspect (){
return(
    <div className="hero">

<p className="preposition">Experiencine comfort and security on your next Trip</p>
<p className="tagline">Find the perfect car for your trip- quick, easy and budget friendly</p><br></br>
<Link to ="/signup" className="ctak">Start Your Journey</Link>
    </div>

);
}