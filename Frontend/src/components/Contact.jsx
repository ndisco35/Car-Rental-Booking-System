import React, { useState, useEffect } from 'react';
import "./styles/contact.css";
const Contact = () => {
useEffect(() => {
  const lazyContents = document.querySelectorAll(".lazy-content");

  function handleIntersection(entries, observer) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }

  const options = {
    rootMargin: "0px",
    threshold: 0.4,
  };

  const observer = new IntersectionObserver(handleIntersection, options);

  lazyContents.forEach((lazyContent) => {
    observer.observe(lazyContent);
  });

  // Optional cleanup to prevent memory leaks
  return () => observer.disconnect();
}, []);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Placeholder for submit logic
    alert('Message sent!');
  };

  return (
    <div className="contact-container lazy-content">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Contact Us</h2>

        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
        </div>

        <div className="form-group">
          <input
            type="email"
            name="email"
             placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

        </div>

        <div className="form-group">
          <textarea
            name="message"
            rows="4"
             placeholder="Enter message.."
            value={formData.message}
            onChange={handleChange}
            required
          />
          
        </div>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
