import React, { useState,useEffect } from "react";
import { useParams,useNavigate,Link } from "react-router-dom";
import "./styles/carForms.css";
///import { Car, Users, ShoppingCart, RotateCcw } from "lucide-react";
export default function UpdateCar() {
  const navigate= useNavigate();
  //fecthin car details
    const [formData, setFormData] = useState({
    name:  "",
    brand:"",
    modelYear: "",
    color: "",
    pricePerDay:"",
    features:""
  });
  const [Car, setCar]= useState([])
    const { id } = useParams(); //car id from url
   useEffect(() => {
      async function fetchCar() {
        try {
          const res = await fetch(`http://localhost:3000/api/cars/${id}`,{
            credentials:'include'}
          );
          const data = await res.json();
          setCar(data);
          console.log(data);
          setFormData({
    name:  data.name,
    brand:data.brand,
    modelYear: data.modelYear,
    color: data.color,
    pricePerDay: data.pricePerDay,
    features: data.features,
  });
          
        
        } catch (err) {
          console.error("Error fetching car:", err);
        }
      }
      fetchCar();
    }, [id]);
  
//deleete car
 async function deleteCar() {
    //e.preventDefault();
        try {
          const res = await fetch(`http://localhost:3000/api/cars/delete/${id}`,
            {method:"DELETE",

            }
          );
          const data = await res.json();
          if(res.ok){
            alert("Car succesfully deleted");
            navigate("/dashboard");
          }
         else {
        seterrMsg(`❌ ${result.message || "Failed to delete car"}`);
      }
        
        } catch (err) {
          console.error("Error deleting car:", err);
        }
      }
//scrool up function

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const [featuredImage, setFeaturedImage] = useState(null);
  const [message, setMessage] = useState("");
   const [errMsg, seterrMsg] = useState("");
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFeaturedImage = (e) => {
    setFeaturedImage(e.target.files[0]);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (featuredImage) data.append("featured_image", featuredImage);

    try {
      const res = await fetch(`http://localhost:3000/api/cars/update/${id}`, {
        method: "POST",
        body: data,
        credentials:'include',
      });

      const result = await res.json();
      if (res.ok) {
           alert("Car succesfully Updated");
            navigate("/dashboard");
        scrollToTop();
        setFeaturedImage(null);
      } else {
        seterrMsg(`❌ ${result.message || "Failed to update car"}`);
      }
    } catch (err) {
      console.error(err);
      seterrMsg("❌ Something went wrong. Try again later.");
    }
  };

  return (
    <div className="car-form-wrap" >
      <form className="car-form" onSubmit={handleSubmit}>
        <h2>Update Car Info</h2>

        {message && <p className="message  alert alert-success">{message}</p>}
          {errMsg && <p className=" alert alert-danger">{errMsg}</p>}
        <label style={{width:"100%"}}>
          Car Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} required 
          />
        </label>
<br></br>
        <label style={{width:"100%"}}> 
          Brand:
          <select name="brand" value={formData.brand} onChange={handleChange} required>
            <option value="">{formData.brand}</option>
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

        <label style={{width:"100%"}}>
          Model Year:
          <input type="number" name="modelYear" value={formData.modelYear} onChange={handleChange} required
          />
        </label>


        <label style={{width:"100%"}}>
          Color:
          <input type="text" name="color" value={formData.color} onChange={handleChange} required />
        </label>

        <label style={{width:"100%"}}>
          Price Per Day:
          <input type="number" name="pricePerDay" value={formData.pricePerDay} onChange={handleChange} required style={{width:"100%"}} />
        </label>

        <label style={{width:"100%"}}>
          Features (separate with commas):
          <input type="text" name="features"  value={formData.features} onChange={handleChange} placeholder="e.g. GPS, Air Conditioning" />
        </label>

        <label style={{width:"100%"}}>
          Featured Image:
          <input type="file" onChange={handleFeaturedImage} accept="image/*" />
        </label>

        <button type="submit" className="btn btn-primary">Upadte Car</button> 
        <button type="button" className="btn btn-danger" style={{marginLeft:"20px"}} onClick={deleteCar}>Delete Car</button>
        <br/><br/>
     <Link to="/dashboard" style={{textDecoration:"none"}}>Back to Dashboard</Link>
      </form>
      
    </div>
  );
}
