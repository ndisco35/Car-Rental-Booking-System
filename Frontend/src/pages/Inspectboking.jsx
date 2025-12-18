import React, { useEffect, useState} from "react";
import { useParams,useNavigate,Link } from "react-router-dom";
import "./styles/inspectbookings.css";

export default function Inspectboking() {
  const { id } = useParams(); // user ID from URL
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
   const [status, setStatus] = useState('');
const userId = JSON.parse(localStorage.getItem('userId'));
const navigate = useNavigate();
  // ===== Fetch user bookings =====
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/orders/${id}`,
          {credentials:'include'}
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

    fetchOrders();
  }, [id]);

 // ===== update order status =====
 const handleChange =  (e) => {
    setStatus(e.target.value);
  };
    const upadteOrders = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/orders/update/${id}`,{
           method: "POST",
        headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ status }),
         credentials:'include'
      });
        if (!response.ok) throw new Error("Failed to update status");
        const data = await response.json();
        alert(data.message);
        navigate("/dashboard");
      } catch (err) {
        console.error(err);
        setError(err.message);
      } 
    };
  


  // ===== Calculate grand total =====
  
  if (loading) return <p className="loading">Loading bookings...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
  
    <div className="bookings-container">
      
<h2>Booking Information</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <>
          <div className="booking-cards">
            {bookings.items.map((item) => (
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
                </div>
              ))}
          
          </div>

          <div className="checkout-section">
           
    

          </div>
        </>
      )}
      <>
      <center>
           <h3 style={{marginBottom:"30px"}}>Grand Total: NGN {bookings.totalPrice}</h3>
            <span>Update Status:</span><select required name="status"
        style={{
          padding: "10px 12px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          outline: "none",
          backgroundColor: "white",
          color: "#333",
          cursor: "pointer",
          transition: "border-color 0.2s ease",
          width:"300px"
        }}
        onChange={handleChange}
        onFocus={(e) => (e.target.style.borderColor = "#007bff")}
        onBlur={(e) => (e.target.style.borderColor = "#ccc")}
      >
        <option value="pending">Pending</option>
        <option value="accepted">Accepted</option>
        <option value="declined">Declined</option>
        <option value="returned">Returned</option>
  
      </select>

      <button
        style={{
          padding: "10px 18px",
          backgroundColor: "#007bff",
          color: "#fff",
          fontSize: "16px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          transition: "background-color 0.2s ease, transform 0.1s ease",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
        onMouseDown={(e) => (e.target.style.transform = "scale(0.97)")}
        onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
        onClick={upadteOrders}
      >
        Submit
      </button><br/><br/>
      <Link to="/dashboard" style={{textDecoration:"none"}}>Back to Dashboard</Link>
      </center>
      </>
    </div>
    
     
  );
}
