/**
 * App.jsx
 * Root Application Component
 * Sets up React Router with routes for all four pages:
 *   /           → Home (Dashboard)
 *   /local-users → LocalUserList (Part A)
 *   /users-api   → UserList (Part B)
 *   /fake-posts  → FakePostList (Part C)
 *
 * The Navbar displays active route highlighting
 */

import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./components/Home";
import LocalUserList from "./components/LocalUserList";
import UserList from "./components/UserList";
import FakePostList from "./components/FakePostList";
import "./App.css";

function App() {
  return (
    <Router>
      {/* ====== Navigation Bar ====== */}
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="nav-logo">⚛️</span>
          <span className="nav-title">React API Integration</span>
        </div>

        <div className="navbar-links">
          {/* NavLink automatically adds 'active' class for current route */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            🏠 Home
          </NavLink>

          <NavLink
            to="/local-users"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            📁 Local Users
          </NavLink>

          <NavLink
            to="/users-api"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            🌐 Users API
          </NavLink>

          <NavLink
            to="/fake-posts"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            📰 Fake Posts
          </NavLink>
        </div>
      </nav>

      {/* ====== Main Content Area ====== */}
      <main className="main-content">
        <Routes>
          {/* Part D: Dashboard / Home */}
          <Route path="/" element={<Home />} />

          {/* Part A: Local JSON fetch */}
          <Route path="/local-users" element={<LocalUserList />} />

          {/* Part B: JSONPlaceholder Fetch API */}
          <Route path="/users-api" element={<UserList />} />

          {/* Part C: DummyJSON Axios fetch */}
          <Route path="/fake-posts" element={<FakePostList />} />

          {/* Fallback: 404 Route */}
          <Route
            path="*"
            element={
              <div className="not-found">
                <h2>404 – Page Not Found</h2>
                <NavLink to="/" className="btn btn-primary">
                  Go Home
                </NavLink>
              </div>
            }
          />
        </Routes>
      </main>

      {/* ====== Footer ====== */}
      <footer className="app-footer">
        <p>
          📚 FSAD Skill 11 &nbsp;|&nbsp; Roll No: 2400030678 &nbsp;|&nbsp; K L
          University
        </p>
      </footer>
    </Router>
  );
}

export default App;
