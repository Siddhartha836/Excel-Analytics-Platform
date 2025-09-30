import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/API";
import "../styles/OwnerDashboard.css";

function OwnerDashboard({ owner, setOwner }) {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [pendingRes, allUsersRes] = await Promise.all([
        API.get("/owner/pending-users"),
        API.get("/owner/all-users")
      ]);
      
      setPendingUsers(pendingRes.data.users);
      setAllUsers(allUsersRes.data.users);
    } catch (err) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleApproveUser = async (userId, permissions) => {
    try {
      await API.post("/owner/approve-user", { userId, permissions });
      setSuccess("User approved successfully!");
      fetchData(); // Refresh data
    } catch (err) {
      setError("Failed to approve user");
    }
  };

  const handleRejectUser = async (userId) => {
    if (window.confirm("Are you sure you want to reject this user?")) {
      try {
        await API.post("/owner/reject-user", { userId });
        setSuccess("User rejected successfully!");
        fetchData(); // Refresh data
      } catch (err) {
        setError("Failed to reject user");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ownerToken");
    localStorage.removeItem("userRole");
    setOwner(null);
    navigate("/owner/login");
  };

  const setSuccess = (message) => {
    // You can implement a toast notification here
    alert(message);
  };

  if (loading) {
    return (
      <div className="owner-dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="owner-dashboard">
      {/* Header */}
      <div className="owner-dashboard-header">
        <div className="owner-info">
          <div className="owner-avatar">👑</div>
          <div className="owner-details">
            <h1>Welcome, {owner?.name}</h1>
            <p>{owner?.company} • {owner?.position}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="owner-dashboard-nav">
        <button 
          className={`nav-tab ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          📊 Dashboard
        </button>
        <button 
          className={`nav-tab ${activeTab === "pending" ? "active" : ""}`}
          onClick={() => setActiveTab("pending")}
        >
          ⏳ Pending Users ({pendingUsers.length})
        </button>
        <button 
          className={`nav-tab ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          👥 All Users ({allUsers.length})
        </button>
      </div>

      {/* Content */}
      <div className="owner-dashboard-content">
        {error && <div className="error-message">{error}</div>}

        {activeTab === "dashboard" && (
          <div className="dashboard-overview">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <h3>Total Users</h3>
                  <p className="stat-number">{allUsers.length}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>Pending Approval</h3>
                  <p className="stat-number">{pendingUsers.length}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <h3>Approved Users</h3>
                  <p className="stat-number">{allUsers.filter(u => u.isApproved).length}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📈</div>
                <div className="stat-info">
                  <h3>Active Today</h3>
                  <p className="stat-number">
                    {allUsers.filter(u => {
                      const today = new Date().toDateString();
                      const lastLogin = u.lastLogin ? new Date(u.lastLogin).toDateString() : null;
                      return lastLogin === today;
                    }).length}
                  </p>
                </div>
              </div>
            </div>

            <div className="recent-activity">
              <h2>Recent Activity</h2>
              <div className="activity-list">
                {allUsers.slice(0, 5).map(user => (
                  <div key={user._id} className="activity-item">
                    <div className="activity-icon">👤</div>
                    <div className="activity-details">
                      <p><strong>{user.name}</strong> {user.isApproved ? 'was approved' : 'registered'}</p>
                      <small>{new Date(user.createdAt).toLocaleDateString()}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "pending" && (
          <div className="pending-users">
            <h2>Pending User Approvals</h2>
            {pendingUsers.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">✅</div>
                <p>No pending users to approve</p>
              </div>
            ) : (
              <div className="users-grid">
                {pendingUsers.map(user => (
                  <div key={user._id} className="user-card pending">
                    <div className="user-header">
                      <div className="user-avatar">👤</div>
                      <div className="user-info">
                        <h3>{user.name}</h3>
                        <p>{user.email}</p>
                        {user.department && <p className="department">{user.department}</p>}
                      </div>
                    </div>
                    <div className="user-actions">
                      <button 
                        onClick={() => handleApproveUser(user._id, ['view', 'upload'])}
                        className="approve-btn"
                      >
                        ✅ Approve
                      </button>
                      <button 
                        onClick={() => handleRejectUser(user._id)}
                        className="reject-btn"
                      >
                        ❌ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "users" && (
          <div className="all-users">
            <h2>All Users</h2>
            <div className="users-grid">
              {allUsers.map(user => (
                <div key={user._id} className={`user-card ${user.isApproved ? 'approved' : 'pending'}`}>
                  <div className="user-header">
                    <div className="user-avatar">👤</div>
                    <div className="user-info">
                      <h3>{user.name}</h3>
                      <p>{user.email}</p>
                      {user.department && <p className="department">{user.department}</p>}
                      <p className="status">
                        {user.isApproved ? '✅ Approved' : '⏳ Pending'}
                      </p>
                    </div>
                  </div>
                  <div className="user-details">
                    <p><strong>Joined:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                    {user.lastLogin && (
                      <p><strong>Last Login:</strong> {new Date(user.lastLogin).toLocaleDateString()}</p>
                    )}
                    {user.permissions && (
                      <p><strong>Permissions:</strong> {user.permissions.join(', ')}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OwnerDashboard; 