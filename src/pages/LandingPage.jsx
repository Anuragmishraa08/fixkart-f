import React from 'react'
import { Link } from 'react-router-dom'
import './LandingPage.css'

const LandingPage = () => {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>FixKart</h2>
        </div>
        <div className="nav-links">
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/signup" className="nav-link primary">Sign Up</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to FixKart</h1>
          <p>Your comprehensive B2B marketplace solution for seamless business operations</p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary">Get Started</Link>
            <Link to="/login" className="btn btn-secondary">Login to Dashboard</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Platform Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Vendor Management</h3>
              <p>Complete vendor onboarding, approval, and management system with KYC verification</p>
            </div>
            <div className="feature-card">
              <h3>Sales Tracking</h3>
              <p>Field sales tracking with GPS, beat planning, and real-time order capture</p>
            </div>
            <div className="feature-card">
              <h3>Inventory Management</h3>
              <p>Real-time inventory tracking and integrated billing management</p>
            </div>
            <div className="feature-card">
              <h3>Delivery Partner</h3>
              <p>Efficient delivery management with real-time tracking and POD upload</p>
            </div>
          </div>
        </div>
      </section>

      <section className="roles">
        <div className="container">
          <h2>User Roles</h2>
          <div className="roles-grid">
            <div className="role-card">
              <h4>Admin</h4>
              <p>Platform control, user management, analytics and reports</p>
            </div>
            <div className="role-card">
              <h4>Vendor</h4>
              <p>Product catalog management, order handling, pricing</p>
            </div>
            <div className="role-card">
              <h4>Salesperson</h4>
              <p>Field sales, beat planning, order capture, retailer engagement</p>
            </div>
            <div className="role-card">
              <h4>Customer</h4>
              <p>Product browsing, ordering, inventory and billing management</p>
            </div>
            <div className="role-card">
              <h4>Delivery Partner</h4>
              <p>Delivery assignments, real-time tracking, status updates</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 FixKart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage