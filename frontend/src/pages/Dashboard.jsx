import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    api("/api/user/profile")
      .then((data) => {
        setUser(data.user);
      })
      .catch((err) => {
        console.error("Profile error:", err);

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setError("Session expired. Please login again.");
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  if (error) {
    return <div className="center">{error}</div>;
  }

  if (!user) {
    return <div className="center">Loading...</div>;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <div className="avatar">
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <h1>
          Welcome, {user.name}! 
        </h1>

        <p className="muted">
          JWT protected dashboard
        </p>

        <div className="profile-box">
          <div>
            <span>Name</span>
            <strong>{user.name}</strong>
          </div>

          <div>
            <span>Email</span>
            <strong>{user.email}</strong>
          </div>
        </div>

        <button
          className="logout"
          type="button"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}