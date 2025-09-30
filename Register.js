import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/API";
import "../styles/Register.css";

function Register({ setUser }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    department: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setIsLoading(true);

    if (formData.name && formData.email && formData.password) {
      try {
        const res = await API.post("/auth/register", formData);
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          password: "",
          department: ""
        });
        
        // Redirect to login after 3 seconds
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } catch (err) {
        setError(err.response?.data?.message || "Registration failed");
      }
    } else {
      setError("Please fill all required fields");
    }
    setIsLoading(false);
  };

  return (
    <div className="register-bg">
      <div className="register-decorations">
        <div className="decoration-shape shape-1"></div>
        <div className="decoration-shape shape-2"></div>
        <div className="decoration-shape shape-3"></div>
        <div className="decoration-shape shape-4"></div>
      </div>
      
      <div className="register-content">
        <div className="register-card">
          <div className="register-header">
            <div className="register-icon">🚀</div>
            <h2 className="register-title">Join E-Analytics</h2>
            <p className="register-subtitle">Create your account and start analyzing data</p>
          </div>
          
          <form onSubmit={handleRegister} className="register-form">
            {error && <div className="error animate-slide-in">{error}</div>}
            {success && (
              <div className="success animate-slide-in">
                <div className="success-icon">✅</div>
                <div>
                  <strong>Registration Successful!</strong>
                  <p>Your account is pending approval. You'll be notified once approved.</p>
                  <p>Redirecting to login...</p>
                </div>
              </div>
            )}
            
            <div className="input-group">
              <div className="input-icon">👤</div>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoFocus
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
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                className="modern-input"
                disabled={isLoading}
                required
              />
            </div>

            <div className="input-group">
              <div className="input-icon">🏢</div>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="modern-input"
                disabled={isLoading}
              >
                <option value="">Select Department</option>
                <option value="IT">IT</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Finance">Finance</option>
                <option value="HR">HR</option>
                <option value="Operations">Operations</option>
                <option value="Research">Research</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="input-group">
              <div className="input-icon">🔒</div>
              <input
                type="password"
                name="password"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                className="modern-input"
                disabled={isLoading}
                required
              />
            </div>
            
            <button 
              type="submit" 
              className={`register-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <span>Create Account</span>
                  <div className="btn-shine"></div>
                </>
              )}
            </button>
            
            <div className="divider">
              <span>Already have an account?</span>
            </div>
            
            <Link to="/login" className="login-link">
              <button type="button" className="login-btn">
                <span>Sign In</span>
                <span className="btn-arrow">←</span>
              </button>
            </Link>

            <div className="owner-link">
              <Link to="/owner/register" className="owner-register-link">
                Register as Owner →
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
