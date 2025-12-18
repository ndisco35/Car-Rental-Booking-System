import {useEffect,useState,React} from "react";
import { Car, Users, ShoppingCart, RotateCcw } from "lucide-react";
import { Link,useNavigate} from "react-router-dom";
import "./styles/dashboard.css";

const Dashboard = () => {
  const navigate= useNavigate();
const[orders, setOrders]= useState([]);
const[Totalcars, setTotalcars]= useState(0);
const[Totalorders, setTotalorders]= useState(0);
const[Totalusers, setTotaluser]= useState(0);
const[Totalreturns, setTotalreturns]= useState(0);
//checking admin status
useEffect(()=>{
const admin = JSON.parse(localStorage.getItem('admin'));
console.log(admin);
if(admin==false){
navigate("/");
}
});
 useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch('http://localhost:3000/api/orders/getorders',
          {credentials:'include'}
        );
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
          
          {credentials:'include'},
        );
        const data = await res.json();
        setOrders(data);
         if(data.length===0){
           setTotalreturns(0);  
        }
        else{
        setTotalreturns(data.length);}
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
        const res = await fetch('http://localhost:3000/api/users/fetchall',
          {credentials:'include'},
        );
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
        const res = await fetch('http://localhost:3000/api/cars/fetchall',
          
          {credentials:'include'},
        );
        const data = await res.json();
        setTotalcars(data.length);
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
            <li style={{backgroundColor:"#334155",padding:"7px"}}><Link to="/dashboard" style={{textDecoration:"none"}}><button className="sidebar-btn"><ShoppingCart size={18}/> Orders</button></Link></li>
            <li><Link to="/cars" style={{textDecoration:"none"}}><button className="sidebar-btn"><Car size={18}/> Cars</button></Link></li>       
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
            <h3>Returning cars toady</h3>
            <p className="stat-number">{Totalreturns}</p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="table-container">
          <h2>Recent Orders</h2>
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Cars</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Total Cost</th>
                 <th>Action</th></tr></thead>
                 <tbody>
  {orders.length > 0 ? (
    orders.map((order) => (
      <tr key={order._id}>
        <td>{order._id}</td>
        <td>{order.user.fullName}</td>
        <td>{order.items.length}</td>
        <td>{order.returnDate}</td>
        <td style={{color:`${order.status==="accepted" ? "green":order.status=="pending"? "black":"red"}`}}>{order.status}</td>
           <td>$ {order.totalPrice}</td>
        <td> <Link to={`/inspectorder/${order._id}`} style={{textDecoration:"none"}}>
          <button className="btn btn-primary">View</button></Link>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="6" style={{ textAlign: "center" }}>
        No orders found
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

export default Dashboard;
