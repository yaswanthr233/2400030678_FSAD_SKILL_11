/**
 * FakePostList.jsx
 * Part C – Fetching data using Axios from DummyJSON API
 * Endpoint: https://dummyjson.com/posts
 * Features:
 *   - Axios for HTTP requests
 *   - Refresh button to re-fetch data
 *   - Dropdown filter to filter posts by userId
 *   - Loading and error states
 */

import { useState, useEffect } from "react";
import axios from "axios";

const FakePostList = () => {
  // State variables
  const [posts, setPosts] = useState([]);           // All fetched posts
  const [filteredPosts, setFilteredPosts] = useState([]); // Displayed posts after filter
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState("all"); // Dropdown filter value
  const [userIds, setUserIds] = useState([]);       // Unique user IDs for dropdown

  // API endpoint
  const API_URL = "https://dummyjson.com/posts?limit=30";

  /**
   * fetchPosts – Axios GET request to DummyJSON
   * Called on mount and on refresh button click
   */
  const fetchPosts = () => {
    setLoading(true);   // Show loading spinner
    setError(null);     // Clear previous errors
    setSelectedUserId("all"); // Reset filter on refresh

    axios
      .get(API_URL)
      .then((response) => {
        const data = response.data.posts;
        setPosts(data);

        // Extract unique user IDs for the filter dropdown
        const uniqueIds = [...new Set(data.map((post) => post.userId))].sort(
          (a, b) => a - b
        );
        setUserIds(uniqueIds);
        setFilteredPosts(data); // Show all posts initially
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  // Fetch posts on component mount
  useEffect(() => {
    fetchPosts();
  }, []);

  /**
   * handleFilterChange – Filter posts when dropdown selection changes
   */
  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedUserId(value);

    if (value === "all") {
      setFilteredPosts(posts); // Show all posts
    } else {
      // Filter posts by selected userId
      const filtered = posts.filter(
        (post) => post.userId === parseInt(value)
      );
      setFilteredPosts(filtered);
    }
  };

  // Loading state UI
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Fetching posts via Axios...</p>
      </div>
    );
  }

  // Error state UI
  if (error) {
    return (
      <div className="error-container">
        <span className="error-icon">⚠️</span>
        <p>Error: {error}</p>
        <button className="btn btn-primary" onClick={fetchPosts}>
          🔄 Retry
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h2 className="page-title">📰 Fake API Posts</h2>
        <p className="page-subtitle">
          Data fetched from{" "}
          <a
            href="https://dummyjson.com/posts"
            target="_blank"
            rel="noreferrer"
            className="api-link"
          >
            dummyjson.com/posts
          </a>{" "}
          using <strong>Axios</strong>
        </p>
        <span className="badge">{filteredPosts.length} Posts Shown</span>
      </div>

      {/* Controls: Refresh Button + Filter Dropdown */}
      <div className="controls-bar">
        {/* Refresh Button */}
        <button className="btn btn-primary" onClick={fetchPosts}>
          🔄 Refresh Posts
        </button>

        {/* Filter Dropdown */}
        <div className="filter-group">
          <label htmlFor="userFilter" className="filter-label">
            Filter by User ID:
          </label>
          <select
            id="userFilter"
            className="filter-select"
            value={selectedUserId}
            onChange={handleFilterChange}
          >
            <option value="all">All Users</option>
            {userIds.map((id) => (
              <option key={id} value={id}>
                User #{id}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="posts-grid">
        {filteredPosts.length === 0 ? (
          <p className="no-results">No posts found for the selected user.</p>
        ) : (
          filteredPosts.map((post) => (
            <div className="post-card" key={post.id}>
              {/* Post Header */}
              <div className="post-header">
                <span className="post-user-badge">User #{post.userId}</span>
                <span className="post-id">Post #{post.id}</span>
              </div>

              {/* Post Title */}
              <h3 className="post-title">{post.title}</h3>

              {/* Post Body */}
              <p className="post-body">{post.body}</p>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="post-tags">
                  {post.tags.map((tag, idx) => (
                    <span key={idx} className="tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Reactions */}
              <div className="post-footer">
                <span className="reaction">
                  👍 {post.reactions?.likes || 0}
                </span>
                <span className="reaction">
                  👎 {post.reactions?.dislikes || 0}
                </span>
                <span className="reaction">👁️ {post.views || 0}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FakePostList;
