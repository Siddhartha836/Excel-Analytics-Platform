import React from "react";
import "../styles/Extra.css";

const chartExamples = [
  {
    title: "Advanced Analytics Dashboard",
    description: "Create comprehensive dashboards with real-time data visualization, interactive charts, and key performance indicators for better business insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: "📊",
    features: ["Real-time Updates", "Interactive Charts", "Custom KPIs"],
    color: "#667eea"
  },
  {
    title: "Data Visualization Suite",
    description: "Transform complex datasets into beautiful, easy-to-understand visualizations with our comprehensive charting tools and templates.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: "📈",
    features: ["Multiple Chart Types", "Custom Templates", "Export Options"],
    color: "#f093fb"
  },
  {
    title: "Business Intelligence Tools",
    description: "Leverage powerful BI tools to analyze trends, forecast outcomes, and make data-driven decisions with confidence and precision.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: "🧠",
    features: ["Trend Analysis", "Forecasting", "Smart Insights"],
    color: "#4facfe"
  }
];

const ExtraContent = () => {
  return (
    <div className="extra-container">
      <div className="extra-header">
        <h1 className="extra-title animate-fade-in">Powerful Analytics Solutions</h1>
        <p className="extra-subtitle animate-fade-in-delay">
          Discover the full potential of your data with our comprehensive suite of analytics tools
        </p>
      </div>
      
      <div className="chart-examples-grid">
        {chartExamples.map((chart, index) => (
          <div
            key={index}
            className="modern-chart-card animate-fade-in-delay"
            style={{
              animationDelay: `${index * 0.2}s`,
              '--card-color': chart.color
            }}
          >
            <div className="card-image-container">
              <img src={chart.image} alt={chart.title} className="card-image" />
              <div className="card-overlay">
                <div className="card-icon" style={{ color: chart.color }}>
                  {chart.icon}
                </div>
              </div>
            </div>
            
            <div className="card-content">
              <h3 className="card-title">{chart.title}</h3>
              <p className="card-description">{chart.description}</p>
              
              <div className="card-features">
                {chart.features.map((feature, featureIndex) => (
                  <span key={featureIndex} className="feature-tag">
                    {feature}
                  </span>
                ))}
              </div>
              
              <button
                className="card-action-btn"
                style={{ backgroundColor: chart.color }}
              >
                <span>Explore More</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="extra-cta">
        <div className="cta-content">
          <h2>Ready to Transform Your Data?</h2>
          <p>Join thousands of professionals who trust E-Analytics for their data visualization needs</p>
          <div className="cta-stats">
            <div className="stat">
              <span className="stat-number">500K+</span>
              <span className="stat-label">Charts Created</span>
            </div>
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Happy Users</span>
            </div>
            <div className="stat">
              <span className="stat-number">99.9%</span>
              <span className="stat-label">Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExtraContent;
