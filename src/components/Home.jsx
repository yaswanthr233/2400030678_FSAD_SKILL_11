/**
 * Home.jsx
 * Part D – Dashboard / Home component
 * Serves as the landing page of the app
 * Contains navigation buttons/links to all three sections:
 *   1. Local Users   (Part A)
 *   2. Users API     (Part B)
 *   3. Fake API Posts (Part C)
 */

import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-badge">FSAD Skill 11</div>
        <h1 className="hero-title">React API Integration</h1>
        <p className="hero-subtitle">
          Demonstrating data fetching using <strong>Fetch API</strong>,{" "}
          <strong>Axios</strong>, and <strong>Local JSON</strong> with React
          functional components
        </p>
        <div className="hero-tags">
          <span className="tech-tag">⚛️ React</span>
          <span className="tech-tag">🌐 Fetch API</span>
          <span className="tech-tag">📡 Axios</span>
          <span className="tech-tag">📁 Local JSON</span>
          <span className="tech-tag">🔀 React Router</span>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="dashboard-grid">
        {/* Card A – Local JSON */}
        <Link to="/local-users" className="dashboard-card card-a">
          <div className="dashboard-card-icon">📁</div>
          <div className="dashboard-card-content">
            <h2 className="dashboard-card-title">Local Users</h2>
            <p className="dashboard-card-desc">
              Fetch user data from a local <code>users.json</code> file stored
              in the <code>public/</code> folder using the Fetch API.
            </p>
            <ul className="dashboard-card-details">
              <li>✅ Fetch API</li>
              <li>✅ Local JSON File</li>
              <li>✅ Loading & Error Handling</li>
            </ul>
          </div>
          <div className="card-go-btn">Explore →</div>
        </Link>

        {/* Card B – JSONPlaceholder API */}
        <Link to="/users-api" className="dashboard-card card-b">
          <div className="dashboard-card-icon">🌐</div>
          <div className="dashboard-card-content">
            <h2 className="dashboard-card-title">Users API</h2>
            <p className="dashboard-card-desc">
              Fetch 10 users from the public{" "}
              <strong>JSONPlaceholder REST API</strong> using the native Fetch
              API.
            </p>
            <ul className="dashboard-card-details">
              <li>✅ Fetch API</li>
              <li>✅ JSONPlaceholder API</li>
              <li>✅ Name, Email, Phone Display</li>
            </ul>
          </div>
          <div className="card-go-btn">Explore →</div>
        </Link>

        {/* Card C – Fake Posts via Axios */}
        <Link to="/fake-posts" className="dashboard-card card-c">
          <div className="dashboard-card-icon">📰</div>
          <div className="dashboard-card-content">
            <h2 className="dashboard-card-title">Fake API Posts</h2>
            <p className="dashboard-card-desc">
              Fetch posts from <strong>DummyJSON API</strong> using{" "}
              <strong>Axios</strong>. Includes a refresh button and dropdown
              filter.
            </p>
            <ul className="dashboard-card-details">
              <li>✅ Axios</li>
              <li>✅ Refresh Button</li>
              <li>✅ Dropdown Filter by User ID</li>
            </ul>
          </div>
          <div className="card-go-btn">Explore →</div>
        </Link>
      </div>

      {/* Info Footer */}
      <div className="home-footer">
        <p>
          🎓 <strong>Subject:</strong> Full Stack Application Development (FSAD)
        </p>
        <p>
          📌 <strong>Roll Number:</strong> 2400030678
        </p>
        <p>
          🏫 <strong>University:</strong> K L University
        </p>
      </div>
    </div>
  );
};

export default Home;
