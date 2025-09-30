import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/About.css";
// import BackButton from "../components/BackButton";

const cardData = [
  {
    icon: "📊",
    title: "Smart Data Upload",
    button: {
      label: "Start Upload",
      action: "/upload"
    },
    text: "Drag & drop Excel files with instant validation and preview",
    features: ["Multi-format support", "Real-time validation", "Secure processing"],
    color: "#21b14c"
  },
  {
    icon: "📈",
    title: "Interactive Charts",
    button: {
      label: "View Charts",
      action: "/charts"
    },
    text: "Generate beautiful, interactive visualizations from your data",
    features: ["Multiple chart types", "Real-time updates", "Export options"],
    color: "#0077ff"
  },
  {
    icon: "🗂️",
    title: "File Management",
    button: {
      label: "Manage Files",
      action: "/files"
    },
    text: "Organize, search, and manage all your uploaded files",
    features: ["Smart search", "Version control", "Bulk operations"],
    color: "#ff6b35"
  },
  {
    icon: "🔍",
    title: "Advanced Analytics",
    button: {
      label: "Analyze Data",
      action: "/charts"
    },
    text: "Deep insights with statistical analysis and trend detection",
    features: ["Statistical analysis", "Trend detection", "Data insights"],
    color: "#8b5cf6"
  },
  {
    icon: "⚡",
    title: "Lightning Fast",
    button: {
      label: "Experience Speed",
      action: "/upload"
    },
    text: "Process large datasets in seconds with optimized algorithms",
    features: ["Instant processing", "Optimized performance", "Real-time results"],
    color: "#f59e0b"
  },
  {
    icon: "🔒",
    title: "Secure & Private",
    button: {
      label: "Learn More",
      action: "/about"
    },
    text: "Your data is encrypted and processed with enterprise-grade security",
    features: ["End-to-end encryption", "Privacy first", "Secure storage"],
    color: "#ef4444"
  }
];

const statsData = [
  { number: "10K+", label: "Files Processed", icon: "📁" },
  { number: "50K+", label: "Charts Generated", icon: "📊" },
  { number: "99.9%", label: "Uptime", icon: "⚡" },
  { number: "24/7", label: "Support", icon: "🛟" }
];
function About() {
  const navigate = useNavigate();
  return (
    <div className="about-container">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">Powerful Features for Data Excellence</h1>
          <p className="hero-subtitle">
            Transform your Excel data into actionable insights with our comprehensive analytics platform
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section animate-fade-in-delay">
        <div className="stats-grid">
          {statsData.map((stat, idx) => (
            <div key={idx} className="stat-card" style={{ animationDelay: `${idx * 0.2}s` }}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2 className="section-title animate-fade-in-delay-2">Why Choose E-Analytics?</h2>
        <div className="about-cards-grid">
          {cardData.map((card, idx) => (
            <div
              key={idx}
              className="feature-card animate-card-hover"
              style={{
                animationDelay: `${idx * 0.1}s`,
                '--card-color': card.color
              }}
            >
              <div className="card-header">
                <div className="card-icon" style={{ color: card.color }}>
                  {card.icon}
                </div>
                <h3 className="card-title">{card.title}</h3>
              </div>
              
              <p className="card-description">{card.text}</p>
              
              <ul className="card-features">
                {card.features.map((feature, featureIdx) => (
                  <li key={featureIdx} className="feature-item">
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button
                className="card-button"
                onClick={() => navigate(card.button.action)}
                style={{ backgroundColor: card.color }}
              >
                <span>{card.button.label}</span>
                <span className="button-arrow">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section animate-fade-in-delay-3">
        <div className="cta-content">
          <h2>Ready to Transform Your Data?</h2>
          <p>Join thousands of users who trust E-Analytics for their data analysis needs</p>
          <div className="cta-buttons">
            <button
              className="cta-button primary"
              onClick={() => navigate("/upload")}
            >
              Get Started Now
            </button>
            <button
              className="cta-button secondary"
              onClick={() => navigate("/register")}
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;