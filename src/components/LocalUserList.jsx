/**
 * LocalUserList.jsx
 * Part A – Fetching data from a local JSON file (public/users.json)
 * Uses the Fetch API with useState and useEffect hooks
 * Displays user cards with name, email, phone, and role
 */

import { useState, useEffect } from "react";

const LocalUserList = () => {
  // State variables for users data, loading, and error handling
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch local JSON from the public folder
    fetch("/users.json")
      .then((response) => {
        // Check if the response is OK (status 200)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);        // Store fetched users in state
        setLoading(false);     // Disable loading indicator
      })
      .catch((err) => {
        setError(err.message); // Store error message
        setLoading(false);     // Disable loading even on error
      });
  }, []); // Empty dependency array – runs only on component mount

  // Render loading spinner
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading local users...</p>
      </div>
    );
  }

  // Render error message
  if (error) {
    return (
      <div className="error-container">
        <span className="error-icon">⚠️</span>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h2 className="page-title">📁 Local Users</h2>
        <p className="page-subtitle">
          Data fetched from <code>public/users.json</code> using{" "}
          <strong>Fetch API</strong>
        </p>
        <span className="badge">{users.length} Users Found</span>
      </div>

      {/* User Cards Grid */}
      <div className="cards-grid">
        {users.map((user) => (
          <div className="card" key={user.id}>
            {/* Avatar with initials */}
            <div className="card-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="card-body">
              <h3 className="card-name">{user.name}</h3>
              <p className="card-detail">
                <span className="icon">📧</span> {user.email}
              </p>
              <p className="card-detail">
                <span className="icon">📞</span> {user.phone}
              </p>
              <span className={`role-badge ${user.role === "Faculty" ? "faculty" : "student"}`}>
                {user.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocalUserList;
