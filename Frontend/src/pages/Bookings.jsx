import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import "./styles/bookings.css";

export default function Bookings() {
  const { id } = useParams(); // user ID from URL
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const userId = JSON.parse(localStorage.getItem('userId'));
const navigate = useNavigate();
  // ===== Fetch user bookings =====
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/bookings/${id}`,
          {credentials:'include'},
        );
        if (!response.ok) throw new Error("Failed to fetch bookings");
        const data = await response.json();
        setBookings(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [id]);

  // ===== Remove booking =====
  const handleRemove = async (userId,carId) => {
  try {
    const response = await fetch(`http://localhost:3000/api/bookings/${carId}/${userId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: 'include',
    
    });

    if (!response.ok) throw new Error("Failed to remove booking");

    const updatedBooking = await response.json();

    // Update UI with new data from backend
    setBookings((prev) =>
      prev.map((booking) =>
        booking.user === updatedBooking.user ? updatedBooking : booking
      )
    );
  } catch (err) {
    alert(err.message);
  }
};

  // ===== Calculate grand total =====
  const grandTotal = bookings.reduce((total, booking) => {
    const bookingTotal = booking.items.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );
    return total + bookingTotal;
  }, 0);
 // ===== Place Order =====
  const placeOrder = async (userId) => {
  try {
    const response = await fetch('http://localhost:3000/api/orders/', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId }),
        credentials: 'include',
    });

    if (!response.ok) throw new Error("Failed to place order");
      alert("order succesully placed");
      navigate("/")
    // Update UI with new data from backend
  } catch (err) {
    alert(err.message);
  }
};
  if (loading) return <p className="loading">Loading bookings...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="bookings-container">
      <h2>My Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <>
          <div className="booking-cards">
            {bookings.map((booking) =>
              booking.items.map((item) => (
                <div className="booking-card" key={item.car._id}>
                  <img
                    src={item.car.featured_image}
                    alt={item.car.name}
                    className="booking-image"
                  />
                  <div className="booking-details">
                    <h3>{item.car.name}</h3>
                    <p>Days: {item.days}</p>
                    <p>Subtotal: NGN {item.subtotal.toLocaleString()}</p>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item.car._id,userId)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="checkout-section">
            <h3>Grand Total: NGN {grandTotal.toLocaleString()}</h3>
            <button className="checkout-btn" onClick={()=>placeOrder(userId)}>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}
