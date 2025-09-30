import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API, { setAuthToken } from "../services/API";
import "../styles/Login.css";

function Login({ setUser }) {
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
        const res = await API.post("/auth/login", { email, password });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userRole", "user");
        setAuthToken(res.data.token);
        setUser({ 
          name: res.data.user.name, 
          email: res.data.user.email,
          role: res.data.user.role,
          permissions: res.data.user.permissions,
          department: res.data.user.department
        });
        navigate("/");
      } catch (err) {
        if (err.response?.data?.isPending) {
          setError("Your account is pending approval. Please contact the owner.");
        } else {
          setError(err.response?.data?.message || "Login failed");
        }
      }
    } else {
      setError("Enter email and password");
    }
    setIsLoading(false);
  };

  return (
    <div className="login-bg">
      <div className="login-decorations">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>
      
      <div className="login-content">
        <div className="login-card">
          <div className="login-header">
            <div className="login-icon">🔐</div>
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to your E-Analytics account</p>
          </div>
          
          <form onSubmit={handleLogin} className="login-form">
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
              className={`login-btn ${isLoading ? 'loading' : ''}`}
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
              <span>New to E-Analytics?</span>
            </div>
            
            <Link to="/register" className="register-link">
              <button type="button" className="register-btn">
                <span>Create Account</span>
                <span className="btn-arrow">→</span>
              </button>
            </Link>

            <div className="owner-login-section">
              <div className="divider">
                <span>Are you an owner?</span>
              </div>
              <Link to="/owner/login" className="owner-login-link">
                <button type="button" className="owner-login-btn">
                  <span>👑 Owner Login</span>
                  <span className="btn-arrow">→</span>
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;