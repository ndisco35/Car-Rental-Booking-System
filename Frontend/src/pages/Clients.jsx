import {useEffect,useState,React} from "react";
import { Car, Users, ShoppingCart, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import "./styles/dashboard.css";

const Clients = () => {
const[orders, setOrders]= useState([]);
const[Totalcars, setTotalcars]= useState(0);
const[Totalorders, setTotalorders]= useState(0);
const[Totalusers, setTotaluser]= useState(0);
const[Client, setClients]= useState([]);
const[Totalreturns, setTotalreturns]= useState(0);
const[page, setpage]= useState(1);
const[pages, setpages]= useState(1);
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

useEffect(() => {
    async function fetchusers(page) {
      try {
        const res = await fetch(`http://localhost:3000/api/users/fetchall?page=${page}&limit=4`,
          {
          credentials:"include",
        }
        );
        const data = await res.json();
        setTotaluser(data.user.length);
        setClients(data.user);
        setpages(data.pages);
      
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    }
    fetchusers(page);
  }, [page]);
//fecting returning vehicles
  useEffect(() => {
    async function returnCars() {
      try {
        const res = await fetch('http://localhost:3000/api/orders/returns',{
          credentials:"include",
        });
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
    async function fetchcars() {
      try {
        const res = await fetch('http://localhost:3000/api/cars/fetchall',{
          credentials: "include"
        });
        const data = await res.json();
        setTotalcars(data.length);
        //setCars(data);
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
                        <li style={{backgroundColor:"#334155",padding:"7px"}}><Link to="/users" style={{textDecoration:"none"}}><button className="sidebar-btn"><Users size={18}/> Users</button></Link></li>
                        <li ><Link to="/dashboard" style={{textDecoration:"none"}}><button className="sidebar-btn"><ShoppingCart size={18}/> Orders</button></Link></li>
                        <li ><Link to="/cars" style={{textDecoration:"none"}}><button className="sidebar-btn"><Car size={18}/> Cars</button></Link></li>       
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
          <h2>Clients</h2>
          <table className="orders-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Address</th>
                <th>City</th></tr>
                </thead>
                 <tbody>
  {Client.length > 0 ? (
    Client.map((user) => (
      <tr key={user._id}>
        <td>{user.fullName}</td>
        <td>{user.email}</td>
        <td>{user.phone}</td>
        <td>{user.address}</td>
           <td>$ {user.city}</td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="6" style={{ textAlign: "center" }}>
        No user found
      </td>
    </tr>
  )}
</tbody>
          </table>
          <div style={{marginTop:"20px",textAlign:"center"}}><button className="btn btn-info" onClick={()=>setpage(page-1)} disabled={page===1}>Previous</button>
          <span style={{margin:"0 10px"}}>page {page} of {pages}</span>
          <button onClick={()=>setpage(page+1)} disabled={page===pages} className="btn btn-info">Next</button></div>
        </div>
      </main>
    </div>
  );
};

export default Clients;
