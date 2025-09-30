import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import ExtraContent from "./ExtraContent";
import Content from "./Content";

function Home() {
  const navigate = useNavigate();
  return (
    <>
    <div
      className="home-bg"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
      }}
    >
      <div className="home-content animate-slide-up">
        <h1 className="home-title animate-fade-in">E-Analytics</h1>
        <div className="home-subtitle animate-fade-in-delay">Transform Your Data Into Insights</div>
        <p className="home-desc animate-fade-in-delay-2">
          Effortlessly upload, view, and analyze your Excel files online. Our platform offers instant statistics, interactive chart visualizations, and secure file management for all your spreadsheet needs.<br/>
         <span>🔍 Your intelligent spreadsheet detective and data analyst.</span>
        </p>
        <div className="home-features animate-fade-in-delay-3">
          <div className="feature-item">
            <span className="feature-icon">📊</span>
            <span>Advanced Analytics</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⚡</span>
            <span>Lightning Fast</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔒</span>
            <span>Secure & Private</span>
          </div>
        </div>
        <div className="home-buttons animate-fade-in-delay-4">
          <button className="home-about-btn primary" onClick={() => navigate("/about")}>
            <span>Explore Features</span>
            <span className="btn-arrow">→</span>
          </button>
          <button className="home-about-btn secondary" onClick={() => navigate("/upload")}>
            <span>Start Analyzing</span>
            <span className="btn-icon">📈</span>
          </button>
        </div>
      </div>
    </div>
    
    {/* Features Preview Section */}
    <div className="features-preview">
      <div className="features-container">
        <h2 className="features-title animate-fade-in">Why Choose E-Analytics?</h2>
        <div className="features-grid">
          <div className="feature-preview-card animate-fade-in-delay">
            <div className="feature-image">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Data Analytics" />
            </div>
            <div className="feature-content">
              <h3>Advanced Analytics</h3>
              <p>Transform your raw Excel data into meaningful insights with our powerful analytics engine.</p>
              <ul>
                <li>Statistical Analysis</li>
                <li>Trend Detection</li>
                <li>Predictive Modeling</li>
              </ul>
            </div>
          </div>
          
          <div className="feature-preview-card animate-fade-in-delay-2">
            <div className="feature-image">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Interactive Charts" />
            </div>
            <div className="feature-content">
              <h3>Interactive Visualizations</h3>
              <p>Create stunning, interactive charts and graphs that bring your data to life.</p>
              <ul>
                <li>Multiple Chart Types</li>
                <li>Real-time Updates</li>
                <li>Export & Share</li>
              </ul>
            </div>
          </div>
          
          <div className="feature-preview-card animate-fade-in-delay-3">
            <div className="feature-image">
              <img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Secure Cloud" />
            </div>
            <div className="feature-content">
              <h3>Secure & Fast</h3>
              <p>Enterprise-grade security with lightning-fast processing for all your data needs.</p>
              <ul>
                <li>End-to-end Encryption</li>
                <li>Cloud Storage</li>
                <li>99.9% Uptime</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Statistics Section */}
    <div className="stats-showcase">
      <div className="stats-container">
        <h2 className="stats-title animate-fade-in">Trusted by Thousands</h2>
        <div className="stats-grid">
          <div className="stat-item animate-fade-in-delay">
            <div className="stat-icon">📊</div>
            <div className="stat-number">50K+</div>
            <div className="stat-label">Files Processed</div>
          </div>
          <div className="stat-item animate-fade-in-delay-2">
            <div className="stat-icon">👥</div>
            <div className="stat-number">10K+</div>
            <div className="stat-label">Happy Users</div>
          </div>
          <div className="stat-item animate-fade-in-delay-3">
            <div className="stat-icon">⚡</div>
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
          <div className="stat-item animate-fade-in-delay-4">
            <div className="stat-icon">🚀</div>
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </div>
    </div>
    
    <div>
      <ExtraContent />
    </div>
    <div>
      <Content />
    </div>
    </>
  );
}

export default Home;