import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

const Dashboard = () => {
  const { user, logout } = useAuth()  // ← useAuth hook use karo
  const navigate = useNavigate()
  const [dashboardData, setDashboardData] = useState({})

  useEffect(() => {
    const mockData = {
      vendor: {
        title: 'Vendor Dashboard',
        metrics: [
          { label: 'Total Products', value: '45' },
          { label: 'Pending Orders', value: '12' },
          { label: 'Total Sales', value: '₹1,24,500' },
          { label: 'Approval Status', value: user?.isApproved ? 'Approved' : 'Pending' }
        ]
      },
      customer: {
        title: 'Customer Dashboard',
        metrics: [
          { label: 'Orders This Month', value: '8' },
          { label: 'Pending Deliveries', value: '2' },
          { label: 'Total Spend', value: '₹89,400' },
          { label: 'Credit Limit', value: '₹50,000' }
        ]
      },
      salesperson: {
        title: 'Sales Dashboard',
        metrics: [
          { label: 'Beats Covered', value: '15' },
          { label: 'Orders Booked', value: '23' },
          { label: 'Commission', value: '₹12,500' },
          { label: 'Customers Visited', value: '18' }
        ]
      },
      delivery_partner: {
        title: 'Delivery Dashboard',
        metrics: [
          { label: 'Deliveries Today', value: '8' },
          { label: 'Pending Deliveries', value: '3' },
          { label: 'On-time Rate', value: '95%' },
          { label: 'Earnings Today', value: '₹1,200' }
        ]
      }
    }

    setDashboardData(mockData[user?.role] || mockData.customer)
  }, [user])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const renderRoleSpecificContent = () => {
    switch (user?.role) {
      case 'vendor':
        return (
          <div className="dashboard-section">
            <h3>Vendor Management</h3>
            <div className="action-cards">
              <div className="action-card" onClick={() => alert('Add Product feature coming soon!')}>
                <h4>Add Product</h4>
                <p>Add new products to your catalog</p>
              </div>
              <div className="action-card" onClick={() => alert('View Orders feature coming soon!')}>
                <h4>View Orders</h4>
                <p>Manage customer orders and fulfillment</p>
              </div>
              <div className="action-card" onClick={() => alert('Analytics feature coming soon!')}>
                <h4>Sales Analytics</h4>
                <p>View sales performance and insights</p>
              </div>
              <div className="action-card" onClick={() => alert('Inventory feature coming soon!')}>
                <h4>Inventory Management</h4>
                <p>Track and manage your stock levels</p>
              </div>
            </div>
          </div>
        )
      
      case 'customer':
        return (
          <div className="dashboard-section">
            <h3>Quick Actions</h3>
            <div className="action-cards">
              <div className="action-card" onClick={() => alert('Browse Products feature coming soon!')}>
                <h4>Browse Products</h4>
                <p>Search and order products from vendors</p>
              </div>
              <div className="action-card" onClick={() => alert('Inventory feature coming soon!')}>
                <h4>Inventory Management</h4>
                <p>Track your stock levels and reorder points</p>
              </div>
              <div className="action-card" onClick={() => alert('Order History feature coming soon!')}>
                <h4>Order History</h4>
                <p>View past orders and track current ones</p>
              </div>
              <div className="action-card" onClick={() => alert('Billing feature coming soon!')}>
                <h4>Billing & Invoices</h4>
                <p>Generate bills and manage invoices</p>
              </div>
            </div>
          </div>
        )

      case 'salesperson':
        return (
          <div className="dashboard-section">
            <h3>Sales Operations</h3>
            <div className="action-cards">
              <div className="action-card" onClick={() => alert('Beat Planning feature coming soon!')}>
                <h4>Beat Planning</h4>
                <p>Plan your daily customer visits</p>
              </div>
              <div className="action-card" onClick={() => alert('Order Booking feature coming soon!')}>
                <h4>Order Booking</h4>
                <p>Capture new orders from customers</p>
              </div>
              <div className="action-card" onClick={() => alert('Customer Engagement feature coming soon!')}>
                <h4>Customer Engagement</h4>
                <p>Log visits and track interactions</p>
              </div>
              <div className="action-card" onClick={() => alert('Performance feature coming soon!')}>
                <h4>Performance Tracking</h4>
                <p>Monitor your sales targets and achievements</p>
              </div>
            </div>
          </div>
        )

      case 'delivery_partner':
        return (
          <div className="dashboard-section">
            <h3>Delivery Operations</h3>
            <div className="action-cards">
              <div className="action-card" onClick={() => alert('Delivery Assignments feature coming soon!')}>
                <h4>Delivery Assignments</h4>
                <p>View and accept delivery tasks</p>
              </div>
              <div className="action-card" onClick={() => alert('Route Tracking feature coming soon!')}>
                <h4>Route Tracking</h4>
                <p>Optimize your delivery routes</p>
              </div>
              <div className="action-card" onClick={() => alert('POD Upload feature coming soon!')}>
                <h4>POD Upload</h4>
                <p>Upload proof of delivery documents</p>
              </div>
              <div className="action-card" onClick={() => alert('Earnings feature coming soon!')}>
                <h4>Earnings Tracking</h4>
                <p>Monitor your delivery earnings</p>
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div className="dashboard-section">
            <h3>Welcome to FixKart</h3>
            <p>Your dashboard is being configured for your role.</p>
          </div>
        )
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>FixKart</h2>
          <span className="nav-subtitle">{dashboardData.title}</span>
        </div>
        <div className="nav-user">
          <div className="user-info">
            <span className="user-name">Welcome, {user.profile?.name || user.email}</span>
            <span className="user-email">{user.email}</span>
          </div>
          <span className="role-badge">{user.role}</span>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <header className="dashboard-header">
          <h1>Welcome back, {user.profile?.name || 'User'}!</h1>
          <p>Here's what's happening with your business today.</p>
        </header>

        <div className="metrics-grid">
          {dashboardData.metrics?.map((metric, index) => (
            <div key={index} className="metric-card">
              <h3>{metric.value}</h3>
              <p>{metric.label}</p>
            </div>
          ))}
        </div>

        {renderRoleSpecificContent()}

        {!user.isApproved && user.role !== 'customer' && (
          <div className="approval-pending">
            <h3>🔒 Account Pending Approval</h3>
            <p>Your account is awaiting admin approval. You'll have full access to all features once your account is verified and approved.</p>
          </div>
        )}

        <div className="dashboard-section">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">📋</div>
              <div className="activity-content">
                <p>Your account was created successfully</p>
                <span className="activity-time">Just now</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">👋</div>
              <div className="activity-content">
                <p>Welcome to FixKart platform</p>
                <span className="activity-time">Today</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard