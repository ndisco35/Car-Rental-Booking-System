import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Inspectcar from "./pages/Inspectcar";
import Bookings from "./pages/Bookings";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Inspectboking from "./pages/Inspectboking";
import Cars from "./pages/Cars";
import Addcar from "./pages/Addcar";
import UpdateCar from "./pages/UpdateCar";
import Clients from "./pages/Clients";
import ReturnCars from "./pages/ReturnCars";
export default function App() {
  return (
    <div>
  <div>
      < Navbar />
      </div>

      <div className="containerz" style={{width:"100%",background:"white",maxWidth:"100%",boxSizing:"border-box"}}>
              <Routes>
                 <Route path="/" element={<Home />} />
                <Route path="/signup" element={<Register />} />
                  <Route path="/login" element={<Login />} />
                   <Route path="/inspect/:id" element={<Inspectcar />} />
                   <Route path="/bookings/:id" element={<Bookings />} />
                     <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/inspectorder/:id" element={<Inspectboking />} />
                        <Route path="/cars" element={<Cars />} />
                        <Route path="/addcars" element={<Addcar />} />
                         <Route path="/users" element={<Clients />} />
                          <Route path="/updatecar/:id" element={<UpdateCar />} />
                <Route path="/return" element={<ReturnCars />} />
              </Routes>
            </div>
             < Footer />
            </div>
  );
}
