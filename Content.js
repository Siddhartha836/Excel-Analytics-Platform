import React from "react";
import "../styles/Content.css";

const chartData = [
  {
    title: "Interactive Dashboards",
    description: "Create stunning, interactive dashboards that update in real-time. Perfect for executive reporting and business monitoring.",
    icon: "📊",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "#667eea",
    benefits: ["Real-time Updates", "Interactive Elements", "Mobile Responsive"]
  },
  {
    title: "Advanced Analytics",
    description: "Leverage machine learning and AI to discover hidden patterns in your data and make predictive insights.",
    icon: "🤖",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "#f093fb",
    benefits: ["AI-Powered Insights", "Pattern Recognition", "Predictive Analytics"]
  },
  {
    title: "Data Visualization",
    description: "Transform complex datasets into beautiful, easy-to-understand visual stories that drive decision making.",
    icon: "📈",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "#4facfe",
    benefits: ["Beautiful Charts", "Custom Themes", "Export Options"]
  },
  {
    title: "Collaboration Tools",
    description: "Share insights seamlessly with your team through collaborative workspaces and real-time commenting.",
    icon: "👥",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "#43e97b",
    benefits: ["Team Collaboration", "Real-time Comments", "Version Control"]
  },
];

const Content = () => {
  return (
    <div className="content-container">
      <div className="content-header">
        <h1 className="content-heading animate-fade-in">Explore Our Features</h1>
        <p className="content-subtitle animate-fade-in-delay">
          Discover powerful tools designed to transform your data analysis experience
        </p>
      </div>
      
      <div className="modern-card-grid">
        {chartData.map((item, index) => (
          <div
            className="modern-card animate-fade-in-delay"
            key={index}
            style={{
              animationDelay: `${index * 0.15}s`,
              '--card-color': item.color
            }}
          >
            <div className="card-image-wrapper">
              <img src={item.image} alt={item.title} className="card-bg-image" />
              <div className="card-overlay-gradient"></div>
              <div className="card-icon-large" style={{ color: item.color }}>
                {item.icon}
              </div>
            </div>
            
            <div className="card-body">
              <h3 className="card-title">{item.title}</h3>
              <p className="card-description">{item.description}</p>
              
              <div className="card-benefits">
                {item.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="benefit-item">
                    <span className="benefit-check">✓</span>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
              
              <button
                className="card-explore-btn"
                style={{
                  background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)`
                }}
              >
                <span>Learn More</span>
                <span className="btn-icon">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="testimonials-section">
        <div className="testimonials-header">
          <h2 className="testimonials-title">What Our Users Say</h2>
          <p className="testimonials-subtitle">Join thousands of satisfied customers worldwide</p>
        </div>
        
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"E-Analytics transformed how we handle data. The insights are incredible!"</p>
              <div className="testimonial-author">
                <div className="author-avatar">👨‍💼</div>
                <div>
                  <div className="author-name">John Smith</div>
                  <div className="author-role">Data Analyst</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"The best analytics platform I've ever used. Highly recommended!"</p>
              <div className="testimonial-author">
                <div className="author-avatar">👩‍💻</div>
                <div>
                  <div className="author-name">Sarah Johnson</div>
                  <div className="author-role">Business Intelligence Manager</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"Intuitive interface and powerful features. Perfect for our team!"</p>
              <div className="testimonial-author">
                <div className="author-avatar">👨‍🔬</div>
                <div>
                  <div className="author-name">Mike Chen</div>
                  <div className="author-role">Research Director</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-section">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>E-Analytics</h3>
            <p>Transforming data into insights</p>
          </div>
          
          <div className="footer-contact">
            <h4>Get in Touch</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">👨‍💻</span>
                <span>Developer: Sonu</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>siddhartha8641@gmail.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>8658282071</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">©</span>
                <span>2025 E-Analytics. All rights reserved.</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>Thank you for choosing E-Analytics! 🚀</p>
        </div>
      </div>
    </div>
  );
};

export default Content;
