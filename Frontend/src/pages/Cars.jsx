import {useEffect,useState,React} from "react";
import { Car, Users, ShoppingCart, RotateCcw,Edit2,Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import "./styles/dashboard.css";

const Cars = () => {
const[orders, setOrders]= useState([]);
const[Totalcars, setTotalcars]= useState(0);
const[Totalorders, setTotalorders]= useState(0);
const[Totalusers, setTotaluser]= useState(0);
const[Cars, setCars]= useState([]);
const[Totalreturns, setTotalreturns]= useState(0)
 useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch('http://localhost:3000/api/orders/getorders',{
          credentials:"include",
        });
        const data = await res.json();
        setOrders(data);
        setTotalorders(data.length);
       // console.log(data);
      } catch (err) {
        console.error("Error fetching car:", err);
      }
    }
    fetchOrders();
  }, []);
//fecting returning vehicles
  useEffect(() => {
    async function returnCars() {
      try {
        const res = await fetch('http://localhost:3000/api/orders/returns',
          {
          credentials:"include",
        }
        );
        const data = await res.json();
        setOrders(data);
        
        setTotalreturns(data.length);
       // console.log(data);
      } catch (err) {
        console.error("Error fetching order:", err);
      }
    }
    returnCars();
  }, []);

useEffect(() => {
    async function fetchusers() {
      try {
        const res = await fetch('http://localhost:3000/api/users/fetchall',{
          credentials:"include",
        });
        const data = await res.json();
        setTotaluser(data.length);
        console.log(Totalusers);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    }
    fetchusers();
  }, []);

useEffect(() => {
    async function fetchcars() {
      try {
        const res = await fetch('http://localhost:3000/api/cars/fetchall',{
          credentials:"include",
        });
        const data = await res.json();
        setTotalcars(data.length);
        setCars(data);
       // console.log(Totalusers);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    }
    fetchcars();
  }, []);
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h3 className="logo">Admin Dasboard</h3>
        <nav>
          <ul>
            <li><Link to="/addcars" style={{textDecoration:"none"}}><button className="sidebar-btn"><Car size={18}/> Add Car</button></Link></li>
                        <li><Link to="/users" style={{textDecoration:"none"}}><button className="sidebar-btn"><Users size={18}/> Users</button></Link></li>
                        <li ><Link to="/dashboard" style={{textDecoration:"none"}}><button className="sidebar-btn"><ShoppingCart size={18}/> Orders</button></Link></li>
                        <li style={{backgroundColor:"#334155",padding:"7px"}}><Link to="/cars" style={{textDecoration:"none"}}><button className="sidebar-btn"><Car size={18}/> Cars</button></Link></li>       
                          <li><Link to="/return" style={{textDecoration:"none"}}><button className="sidebar-btn"><RotateCcw size={18}/> Returning</button></Link></li>
            
          </ul>
        </nav>
      </aside>

      {/* Main Dashboard */}
      <main className="main-content">
        {/* Top Summary Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-number">{Totalusers}</p>
          </div>
          <div className="stat-card">
            <h3>Cars Added</h3>
            <p className="stat-number">{Totalcars}</p>
          </div>
          <div className="stat-card">
            <h3>Total Orders</h3>
            <p className="stat-number">{Totalorders}</p>
          </div>
            <div className="stat-card">
            <h3>Returning cars today</h3>
            <p className="stat-number">{Totalreturns}</p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="table-container">
          <h2>Cars</h2>
          <table className="orders-table">
            <thead>
              <tr>
                <th>Car ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Brand</th>
                <th>Availability</th>
                <th>Price/day</th>
                 <th>Action</th></tr></thead>
                 <tbody>
  {Cars.length > 0 ? (
    Cars.map((car) => (
      <tr key={car._id}>
        <td>{car._id}</td>
        <td><img src={car.featured_image}  style={{width:"100px",height:"70px"}}/></td>
        <td>{car.name}</td>
        <td>{car.brand}</td>
       {car.available? <td>True</td>: <td>False</td>}
           <td>$ {car.pricePerDay}</td>
        <td> <Link to={`/updatecar/${car._id}`} style={{textDecoration:"none"}}>
          <button className="btn btn-primary"><Edit2 size={18}/></button></Link>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="6" style={{ textAlign: "center" }}>
        No car added yet found
      </td>
    </tr>
  )}
</tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Cars;
