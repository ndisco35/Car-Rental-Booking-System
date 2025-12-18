import React, { useState } from 'react';
import './styles/signup.css';
import { Link } from "react-router-dom";
const Register = () => {
   const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    gender: '',
    address: '',
    phone: '',
    city: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission logic here
   try {
      const res = await fetch('http://localhost:3000/api/users/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
          credentials: 'include',
      });
      console.log("Sending form:", formData);

      const data = await res.json();
      if (!res.ok) {
        setError(data.msg || 'Registration failed');
        return;
      }
      localStorage.setItem('user', JSON.stringify(data.username));
      setSuccess("Registration Succesful");
    } catch (err) {
      setError('Something went wrong');
    }
  };


  return (
    <div className="form-container">
      <form className="registration-form" onSubmit={handleSubmit}>
        <h2>Register</h2>
 {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
        <div className="form-group">
          
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"  
            value={formData.fullName}
            onChange={handleChange}
            required
            style={{color:"black"}}
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email"  
            name="email"
            value={formData.email}
            onChange={handleChange}
              style={{color:"black"}}
            required
          />
        </div>

        <div className="form-group">
        
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Gender --</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="nonbinary">Non-Binary</option>
            <option value="prefer_not_say">Prefer not to say</option>
          </select>
        </div>

        <div className="form-group">
          <input
            type="text"
            name="address"
            placeholder="Address"  
            value={formData.address}
            onChange={handleChange}
              style={{color:"black"}}
            required
          />
        </div>

        <div className="form-group">
          <input
            type="number"
            name="phone"
            placeholder="Phone number"  
            value={formData.phone}
            onChange={handleChange}
              style={{color:"black"}}
            required
          />
        </div>

        <div className="form-group">
        
          <input
            type="text"
            placeholder="City"  
            name="city"
            value={formData.city}
            onChange={handleChange}
              style={{color:"black"}}
            required
          />
        </div>
<div className="form-group">
          <input
            type="password"
            name="password"
            placeholder="Password"            
            value={formData.password}
            onChange={handleChange}
              style={{color:"black"}}
            required
          />
        </div>
        <button type="submit" className="submit-btn">Submit</button><br/>
          <p style={{marginTop:"10px"}}>Already have an account? <Link to ="/login" style={{textDecoration:"none"}}>Login here</Link></p>
      </form>
    
    </div>
  );
}

export default Register;
