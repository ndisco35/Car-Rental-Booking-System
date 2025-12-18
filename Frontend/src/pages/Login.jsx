import React, { useState } from 'react';
import './styles/signup.css';
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from 'react';
const Login = () => {
  const [error, setError] = useState('');
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
   
  });
const[buttonLabel, setbuttonLabel]= useState("Login");
  const handleChange =  (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
const ChangbuttonLabel= (data)=>{
 if(data.admin==true){
          localStorage.setItem('admin', JSON.stringify(data.admin));
             navigate('/dashboard');
            
       }else{
      navigate('/');}
}
  const handleSubmit =  async  (e) => {
    e.preventDefault();
    // Handle form submission logic here
     try {
      const res = await fetch('http://localhost:3000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
          credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Login failed');
        return;
      }
      // store token (for demo). Production: consider HTTP-only cookie.
        setbuttonLabel("Authenticating....");
  setTimeout(() => ChangbuttonLabel(data), 2000);
    
          
      localStorage.setItem('user', JSON.stringify(data.username));
       localStorage.setItem('userId', JSON.stringify(data._id));
     
    } catch (err) {
      setError('Something went wrong');
    }
  };
  

  return (
    <div className="form-container">
      <form className="registration-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

       {error && <div className="alert alert-danger">{error}</div>}

        <div className="form-group">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
             placeholder="Password"
             style={{color:"black"}}
          />
        </div>

       <div className="form-group">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
             style={{color:"black"}}
            required
          />
        </div>
       

        

        <button type="submit" className="submit-btn">{buttonLabel}</button>
          <p style={{marginTop:"10px"}}>Don't have account? <Link to ="/signup" style={{textDecoration:"none"}}>signUp</Link></p>
     
      </form>
    </div>
  );
};

export default Login;
