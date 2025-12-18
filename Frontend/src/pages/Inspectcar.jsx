import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Inspectcar() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [days, setDays] = useState(1);
  const [pickupDay, setPickupDay] = useState("today");
  const [subtotal, setSubtotal] = useState(0);
const navigate = useNavigate();
const userId = JSON.parse(localStorage.getItem('userId'));
  useEffect(() => {
    async function fetchCar() {
      try {
        const res = await fetch(`http://localhost:3000/api/cars/${id}`,
          {
          credentials:"include",
        }
        );
        const data = await res.json();
        setCar(data);
        setSubtotal(data.pricePerDay);
      } catch (err) {
        console.error("Error fetching car:", err);
      }
    }
    fetchCar();
  }, [id]);


  useEffect(() => {
    if (car) setSubtotal(car.pricePerDay * days);
  }, [days, car]);
const redirect= ()=>{
  navigate(`/bookings/${userId}`);
}
  const handleBooking = async () => {
    if (!car) return;

    const today = new Date();
const pickupDates = pickupDay === "today" ? new Date(today) : new Date(today.getTime() + 24*60*60*1000);
const returnDates = new Date(pickupDates.getTime() + days * 24 * 60 * 60 * 1000);
const formatDate = (date) => date.toISOString().split('T')[0];

const pickupDate= formatDate(pickupDates);
const returnDate= formatDate(returnDates);
    const bookingData = {
      carId: car._id,
      pickupDate,
      returnDate,
      days,
      subtotal,
      userId
    };
const user = localStorage.getItem("user");
    if (!user) {
      alert("Please login first");
      navigate("/login")
      return;
    } else{
    try {
      const res = await fetch("http://localhost:3000/api/bookings/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
        credentials:"include",
      });

      if (res.ok) alert("Booking successful!");
     // else alert("Car Already added to bookings");
    } catch (err) {
      console.error("Booking error:", err.message);
    }
  }
  };

  if (!car) return <p>Loading car details...</p>;

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px", justifyContent:"center" }}>
      <img src={car.featured_image} style={{width:"50%"}} /><br/>
       
      <h2>{car.name}</h2>
      <p>Explore extra images about this Vehicle</p>
      <div style={{width:"500px", display:"flex",flexDirection:"row",overflow:"auto",scrollBehavior:"smooth",gap:"1rem"}}>
<div style={{flex:"0 0 auto",width:"200px",height:"150px",}}>
<img src={car.car_images[0]} style={{width:"100%",height:"100%"}} /><br/>
</div>
<div style={{flex:"0 0 auto",width:"200px",height:"150px",}}>
<img src={car.car_images[1]} style={{width:"100%",height:"100%"}} /><br/>
</div>
<div style={{flex:"0 0 auto",width:"200px",height:"150px",}}>
<img src={car.car_images[2]} style={{width:"100%",height:"100%"}} /><br/>
</div>
      </div>
      <p>Price per day: <span style={{fontWeight:"bolder"}}>${car.pricePerDay}</span></p>
    <p>Features: <span style={{fontWeight:"bolder"}}>${car.features}</span></p>
      <div style={{ marginTop: "20px" }}>
        <label>Duration of usage: </label>
        <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value="1">1 Day</option>
          <option value="2">2 Days</option>
          <option value="3">3 Days</option>
        </select>

        <br />
        <br />

        <label>Pickup Day: </label>
        <select value={pickupDay} onChange={(e) => setPickupDay(e.target.value)}>
          <option value="today">Today</option>
          <option value="tomorrow">Tomorrow</option>
        </select>

        <br />
        <br />

        <p>
          <strong>Subtotal:</strong> ${subtotal}
        </p>

        <button onClick={handleBooking} style={{
          width: "250px",
          height:"40px",
 display: "block",
  margin: "0 auto 1.5rem ",
  padding: "0.75rem 1.5rem ",
      color: "#030d1b",
  background: "linear-gradient(90deg, #ffd166, #ff9a3c)",
  border: "none",
  borderRadius: "8px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 4px 10px rgba(206, 226, 22, 0.3)",
  transition: "all 0.3s ease"
        }}>Add to Booking</button><br/>
         <button onClick={redirect}  style={{
          width: "250px",
          height:"40px",
 display: "block",
  margin: "0 auto 1.5rem ",
  padding: "0.75rem 1.5rem ",
      color: "#ebeef3ff",
  background: "linear-gradient(90deg, #0a0430ff, #0f032eff)",
  border: "none",
  borderRadius: "8px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 4px 10px rgba(206, 226, 22, 0.3)",
  transition: "all 0.3s ease"
        }}>View Your Bookings</button>
      </div>
    </div>
  );
}

export default Inspectcar;
