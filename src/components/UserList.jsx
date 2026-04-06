/**
 * UserList.jsx
 * Part B – Fetching data from JSONPlaceholder public API
 * Uses the native Fetch API with useState and useEffect hooks
 * Endpoint: https://jsonplaceholder.typicode.com/users
 */

import { useState, useEffect } from "react";

const UserList = () => {
  // State: users data, loading state, error state
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // JSONPlaceholder API endpoint
  const API_URL = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    // Fetch users from the public REST API
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to fetch. Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);     // Update users state
        setLoading(false);  // Turn off loading
      })
      .catch((err) => {
        setError(err.message); // Capture and display error
        setLoading(false);
      });
  }, []); // Runs only once when component mounts

  // Loading state UI
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Fetching users from JSONPlaceholder API...</p>
      </div>
    );
  }

  // Error state UI
  if (error) {
    return (
      <div className="error-container">
        <span className="error-icon">⚠️</span>
        <p>Error: {error}</p>
        <p className="error-hint">Please check your internet connection.</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h2 className="page-title">🌐 Users API</h2>
        <p className="page-subtitle">
          Data fetched from{" "}
          <a
            href={API_URL}
            target="_blank"
            rel="noreferrer"
            className="api-link"
          >
            jsonplaceholder.typicode.com/users
          </a>{" "}
          using <strong>Fetch API</strong>
        </p>
        <span className="badge">{users.length} Users Loaded</span>
      </div>

      {/* User Cards Grid */}
      <div className="cards-grid">
        {users.map((user) => (
          <div className="card" key={user.id}>
            {/* Avatar with first letter of name */}
            <div className="card-avatar api-avatar">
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
              <p className="card-detail">
                <span className="icon">🏢</span> {user.company?.name}
              </p>
              <p className="card-detail">
                <span className="icon">🌍</span> {user.address?.city}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
