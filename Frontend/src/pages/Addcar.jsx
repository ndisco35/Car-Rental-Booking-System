import React, { useState } from "react";
import { useParams,useNavigate,Link } from "react-router-dom";
import "./styles/carForms.css";

export default function AddCar() {
  
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    modelYear: "",
    transmission: "",
    fuelType: "",
    seats: "",
    color: "",
    pricePerDay: "",
    features: "",
  });
//scrool up function

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const [featuredImage, setFeaturedImage] = useState(null);
  const [carImages, setCarImages] = useState([]);
  const [message, setMessage] = useState("");
   const [errMsg, seterrMsg] = useState("");
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFeaturedImage = (e) => {
    setFeaturedImage(e.target.files[0]);
  };

  const handleCarImages = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 3) {
      alert("You can upload up to 3 car images.");
      return;
    }
    setCarImages(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (featuredImage) data.append("featured_image", featuredImage);
    carImages.forEach((img) => data.append("car_images", img));

    try {
      const res = await fetch("http://localhost:3000/api/cars/upload", {
        method: "POST",
        body: data,
        credentials:'include',
      });

      const result = await res.json();
      if (res.ok) {
        setMessage("✅ Car added successfully!");
        scrollToTop();
        setFormData({
          name: "",
          brand: "",
          modelYear: "",
          transmission: "",
          fuelType: "",
          seats: "",
          color: "",
          pricePerDay: "",
          features: "",
        });
        setFeaturedImage(null);
        setCarImages([]);
      } else {
        seterrMsg(`❌ ${result.message || "Failed to add car"}`);
      }
    } catch (err) {
      console.error(err);
      seterrMsg("❌ Something went wrong. Try again later.");
    }
  };

  return (
    <div className="car-form-wrap">
      <form className="car-form" onSubmit={handleSubmit}>
        <h2>Add New Car</h2>

        {message && <p className="message  alert alert-success">{message}</p>}
          {errMsg && <p className=" alert alert-danger">{errMsg}</p>}
        <label>
          Car Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </label>

        <label>
          Brand:
          <select name="brand" value={formData.brand} onChange={handleChange} required>
            <option value="">-- Select Brand --</option>
            <option value="Toyota">Toyota</option>
            <option value="Honda">Honda</option>
            <option value="Ford">Ford</option>
            <option value="BMW">BMW</option>
            <option value="Mercedes">Mercedes</option>
            <option value="Audi">Audi</option>
            <option value="Nissan">Nissan</option>
            <option value="Hyundai">Hyundai</option>
            <option value="Kia">Kia</option>
            <option value="Chevrolet">Chevrolet</option>
          </select>
        </label>

        <label>
          Model Year:
          <input type="number" name="modelYear" value={formData.modelYear} onChange={handleChange} required />
        </label>

        <label>
          Transmission:
          <select name="transmission" value={formData.transmission} onChange={handleChange} required>
            <option value="">-- Select --</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </select>
        </label>

        <label>
          Fuel Type:
          <select name="fuelType" value={formData.fuelType} onChange={handleChange} required>
            <option value="">-- Select --</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Electric">Electric</option>
          </select>
        </label>

        <label>
          Seats:
          <input type="number" name="seats" value={formData.seats} onChange={handleChange} required />
        </label>

        <label>
          Color:
          <input type="text" name="color" value={formData.color} onChange={handleChange} required />
        </label>

        <label>
          Price Per Day:
          <input type="number" name="pricePerDay" value={formData.pricePerDay} onChange={handleChange} required />
        </label>

        <label>
          Features (separate with commas):
          <input type="text" name="features" value={formData.features} onChange={handleChange} placeholder="e.g. GPS, Air Conditioning" />
        </label>

        <label>
          Featured Image:
          <input type="file" onChange={handleFeaturedImage} accept="image/*" required />
        </label>

        <label>
          Car Images (up to 3):
          <input type="file" multiple onChange={handleCarImages} accept="image/*" />
        </label>

        <button type="submit" className="submit-btn">Add Car</button><br/><br/>
     <Link to="/dashboard" style={{textDecoration:"none"}}>Back to Dashboard</Link>
      </form>
      
    </div>
  );
}
