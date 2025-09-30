import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API, { setAuthToken } from "../services/API";
import "../styles/OwnerLogin.css";

function OwnerLogin({ setOwner }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (email && password) {
      try {
        const res = await API.post("/owner/login", { email, password });
        localStorage.setItem("ownerToken", res.data.token);
        localStorage.setItem("userRole", "owner");
        setAuthToken(res.data.token);
        setOwner({ 
          name: res.data.owner.name, 
          email: res.data.owner.email,
          company: res.data.owner.company,
          position: res.data.owner.position
        });
        navigate("/owner/dashboard");
      } catch (err) {
        setError(err.response?.data?.message || "Login failed");
      }
    } else {
      setError("Enter email and password");
    }
    setIsLoading(false);
  };

  return (
    <div className="owner-login-bg">
      <div className="owner-login-decorations">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
        <div className="decoration-circle circle-4"></div>
      </div>
      
      <div className="owner-login-content">
        <div className="owner-login-card">
          <div className="owner-login-header">
            <div className="owner-login-icon">👑</div>
            <h2 className="owner-login-title">Owner Portal</h2>
            <p className="owner-login-subtitle">Access your E-Analytics dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="owner-login-form">
            {error && <div className="error animate-slide-in">{error}</div>}
            
            <div className="input-group">
              <div className="input-icon">📧</div>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
                className="modern-input"
                disabled={isLoading}
              />
            </div>
            
            <div className="input-group">
              <div className="input-icon">🔒</div>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="modern-input"
                disabled={isLoading}
              />
            </div>
            
            <button 
              type="submit" 
              className={`owner-login-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <div className="btn-shine"></div>
                </>
              )}
            </button>
            
            <div className="divider">
              <span>Don't have an owner account?</span>
            </div>
            
            <Link to="/owner/register" className="owner-register-link">
              <button type="button" className="owner-register-btn">
                <span>Register as Owner</span>
                <span className="btn-arrow">→</span>
              </button>
            </Link>

            <div className="back-to-user">
              <Link to="/login" className="back-link">
                ← Back to User Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OwnerLogin; 