import React, { useState, useEffect } from "react";
import "../styles/FooterPage.css";
import BackButton from "../components/BackButton";

function FooterPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  const testimonials = [
    {
      text: "E-Analytics transformed how we handle data. The insights are incredible!",
      author: "John Smith",
      role: "Data Analyst",
      avatar: "👨‍💼",
      rating: 5
    },
    {
      text: "The best analytics platform I've ever used. Highly recommended!",
      author: "Sarah Johnson",
      role: "Business Intelligence Manager",
      avatar: "👩‍💻",
      rating: 5
    },
    {
      text: "Intuitive interface and powerful features. Perfect for our team!",
      author: "Mike Chen",
      role: "Research Director",
      avatar: "👨‍🔬",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Load theme preference from localStorage on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('footerTheme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  // Save theme preference to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('footerTheme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`footerpage-container ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <BackButton />
      
      {/* Theme Toggle Button */}
      <div className="theme-toggle-container">
        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        >
          <div className="toggle-track">
            <div className="toggle-thumb">
              <span className="toggle-icon">
                {isDarkMode ? '🌙' : '☀️'}
              </span>
            </div>
          </div>
          <span className="toggle-label">
            {isDarkMode ? 'Dark Mode' : 'Light Mode'}
          </span>
        </button>
      </div>
      
      {/* Hero Section */}
      <div className="footer-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">What Our Users Say</span>
          </h1>
          <p className="hero-subtitle">
            Join thousands of satisfied customers worldwide
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-icon">🌟</span>
              <span className="stat-value">4.9/5</span>
              <span className="stat-desc">Rating</span>
            </div>
            <div className="hero-stat">
              <span className="stat-icon">👥</span>
              <span className="stat-value">15K+</span>
              <span className="stat-desc">Happy Users</span>
            </div>
            <div className="hero-stat">
              <span className="stat-icon">🏆</span>
              <span className="stat-value">99.9%</span>
              <span className="stat-desc">Satisfaction</span>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="testimonials-section">
        <div className="testimonials-container">
          <div className="testimonial-card active">
            <div className="testimonial-content">
              <div className="quote-icon">💬</div>
              <p className="testimonial-text">
                "{testimonials[currentTestimonial].text}"
              </p>
              <div className="testimonial-rating">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonials[currentTestimonial].avatar}
                </div>
                <div className="author-info">
                  <h4 className="author-name">{testimonials[currentTestimonial].author}</h4>
                  <p className="author-role">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="testimonial-indicators">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>

      <footer className="modern-footer">
        {/* Animated Background Elements */}
        <div className="footer-bg-elements">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="floating-shape shape-4"></div>
          <div className="floating-shape shape-5"></div>
          <div className="floating-shape shape-6"></div>
        </div>
        
        <div className="footer-content">
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="logo-container">
                <span className="logo-icon">📊</span>
                <div className="logo-glow"></div>
              </div>
              <span className="brand-name">E-Analytics</span>
            </div>
            <p className="brand-tagline">
              <span className="highlight">Transforming data into insights</span> with cutting-edge analytics and AI-powered solutions
            </p>
            <div className="brand-features">
              <div className="feature-item">
                <span className="feature-icon">⚡</span>
                <span>Lightning Fast</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔒</span>
                <span>Secure & Private</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🎯</span>
                <span>Accurate Results</span>
              </div>
            </div>
            <div className="brand-stats">
              <div className="stat-item">
                <span className="stat-number">15K+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100M+</span>
                <span className="stat-label">Data Points</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
            </div>
          </div>
          
          <div className="footer-sections">
            <div className="footer-section">
              <h3>
                <span className="section-icon">🚀</span>
                Platform
              </h3>
              <ul>
                <li><a href="#features"><span className="link-icon">✨</span>Features</a></li>
                <li><a href="#analytics"><span className="link-icon">📈</span>Analytics</a></li>
                <li><a href="#charts"><span className="link-icon">📊</span>Charts</a></li>
                <li><a href="#reports"><span className="link-icon">📋</span>Reports</a></li>
                <li><a href="#dashboard"><span className="link-icon">🎯</span>Dashboard</a></li>
                <li><a href="#api"><span className="link-icon">🔌</span>API Access</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>
                <span className="section-icon">🛠️</span>
                Support
              </h3>
              <ul>
                <li><a href="#help"><span className="link-icon">❓</span>Help Center</a></li>
                <li><a href="#docs"><span className="link-icon">📚</span>Documentation</a></li>
                <li><a href="#tutorials"><span className="link-icon">🎓</span>Tutorials</a></li>
                <li><a href="#faq"><span className="link-icon">💡</span>FAQ</a></li>
                <li><a href="#community"><span className="link-icon">👥</span>Community</a></li>
                <li><a href="#support"><span className="link-icon">🎧</span>24/7 Support</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>
                <span className="section-icon">📞</span>
                Get in Touch
              </h3>
              <div className="contact-card">
                <div className="developer-info">
                  <div className="developer-avatar">
                    <span className="avatar-emoji">👨‍💻</span>
                    <div className="avatar-status"></div>
                  </div>
                  <div className="developer-details">
                    <h4 className="developer-title">Developer: <span className="dev-name">Sonu</span></h4>
                    <p className="developer-bio">Full-Stack Developer & Data Enthusiast</p>
                  </div>
                </div>
                
                <div className="contact-methods">
                  <a href="mailto:siddhartha8641@gmail.com" className="contact-method email">
                    <span className="contact-icon">📧</span>
                    <div className="contact-details">
                      <span className="contact-label">Email</span>
                      <span className="contact-value">siddhartha8641@gmail.com</span>
                    </div>
                  </a>
                  
                  <a href="tel:+918658282071" className="contact-method phone">
                    <span className="contact-icon">📱</span>
                    <div className="contact-details">
                      <span className="contact-label">Phone</span>
                      <span className="contact-value">+91 8658282071</span>
                    </div>
                  </a>
                  
                  <div className="contact-method location">
                    <span className="contact-icon">🌍</span>
                    <div className="contact-details">
                      <span className="contact-label">Location</span>
                      <span className="contact-value">India, Asia</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="social-links">
                <a href="#linkedin" className="social-link linkedin" title="Connect on LinkedIn">
                  <span className="social-icon">💼</span>
                  <span className="social-label">LinkedIn</span>
                </a>
                <a href="#github" className="social-link github" title="View GitHub Profile">
                  <span className="social-icon">🔗</span>
                  <span className="social-label">GitHub</span>
                </a>
                <a href="#twitter" className="social-link twitter" title="Follow on Twitter">
                  <span className="social-icon">🐦</span>
                  <span className="social-label">Twitter</span>
                </a>
                <a href="#instagram" className="social-link instagram" title="Follow on Instagram">
                  <span className="social-icon">📷</span>
                  <span className="social-label">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-divider">
            <div className="divider-glow"></div>
          </div>
          <div className="footer-bottom-content">
            <div className="copyright-section">
              <p className="copyright">
                &copy; {new Date().getFullYear()} E-Analytics Platform. All rights reserved.
              </p>
              <div className="legal-links">
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
                <a href="#cookies">Cookie Policy</a>
              </div>
            </div>
            <div className="developer-section">
              <p className="developer-credit">
                Crafted with <span className="heart">❤️</span> by <span className="developer-name">Sonu</span>
              </p>
              <div className="tech-stack">
                <span className="tech-item">React</span>
                <span className="tech-item">Node.js</span>
                <span className="tech-item">MongoDB</span>
                <span className="tech-item">Express</span>
              </div>
              <p className="thank-you-message">
                Thank you for choosing E-Analytics! <span className="rocket">🚀</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default FooterPage;