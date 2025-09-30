import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/API";
import "../styles/OwnerRegister.css";

function OwnerRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    company: "",
    position: "",
    phone: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      setIsLoading(false);
      return;
    }

    try {
      const { confirmPassword, ...registrationData } = formData;
      const res = await API.post("/owner/register", registrationData);
      
      setSuccess("Owner registration successful! You can now login.");
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        company: "",
        position: "",
        phone: ""
      });
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/owner/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
    setIsLoading(false);
  };

  return (
    <div className="owner-register-bg">
      <div className="owner-register-decorations">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
        <div className="decoration-circle circle-4"></div>
        <div className="decoration-circle circle-5"></div>
      </div>
      
      <div className="owner-register-content">
        <div className="owner-register-card">
          <div className="owner-register-header">
            <div className="owner-register-icon">👑</div>
            <h2 className="owner-register-title">Owner Registration</h2>
            <p className="owner-register-subtitle">Create your E-Analytics owner account</p>
          </div>
          
          <form onSubmit={handleSubmit} className="owner-register-form">
            {error && <div className="error animate-slide-in">{error}</div>}
            {success && <div className="success animate-slide-in">{success}</div>}
            
            <div className="form-row">
              <div className="input-group">
                <div className="input-icon">👤</div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="modern-input"
                  disabled={isLoading}
                  required
                />
              </div>
              
              <div className="input-group">
                <div className="input-icon">📧</div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="modern-input"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="input-group">
                <div className="input-icon">🏢</div>
                <input
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={handleChange}
                  className="modern-input"
                  disabled={isLoading}
                  required
                />
              </div>
              
              <div className="input-group">
                <div className="input-icon">💼</div>
                <input
                  type="text"
                  name="position"
                  placeholder="Position/Title"
                  value={formData.position}
                  onChange={handleChange}
                  className="modern-input"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="input-group">
                <div className="input-icon">📞</div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="modern-input"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="input-group">
                <div className="input-icon">🔒</div>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="modern-input"
                  disabled={isLoading}
                  required
                />
              </div>
              
              <div className="input-group">
                <div className="input-icon">🔒</div>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="modern-input"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>
            
            <button 
              type="submit" 
              className={`owner-register-submit-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <span>Create Owner Account</span>
                  <div className="btn-shine"></div>
                </>
              )}
            </button>
            
            <div className="divider">
              <span>Already have an owner account?</span>
            </div>
            
            <Link to="/owner/login" className="owner-login-link">
              <button type="button" className="owner-login-btn">
                <span>Sign In</span>
                <span className="btn-arrow">→</span>
              </button>
            </Link>

            <div className="back-to-user">
              <Link to="/register" className="back-link">
                ← Back to User Registration
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OwnerRegister; 