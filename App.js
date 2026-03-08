import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateHackathon from "./pages/CreateHackathon";
import HackathonDetails from "./pages/HackathonDetails";
import MyDashboard from "./pages/MyDashboard";

function App() {
  return (
    <Router>
      <div style={{ background: "#0f172a", minHeight: "100vh", color: "white" }}>

        {/* Navbar */}
        <nav style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "15px 40px",
          background: "#020617"
        }}>
          <h2 style={{ color: "#22c55e" }}>HackSphere</h2>

          <div style={{ display: "flex", gap: "20px" }}>
            <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
            <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
            <Link to="/register" style={{ color: "white", textDecoration: "none" }}>Register</Link>
            <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>Dashboard</Link>

            {/* Added Personal Dashboard Link */}
            <Link to="/mydashboard" style={{ color: "white", textDecoration: "none" }}>My Dashboard</Link>

            <Link to="/create" style={{ color: "white", textDecoration: "none" }}>Create Hackathon</Link>
          </div>
        </nav>

        {/* Routes */}
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/create" element={<CreateHackathon />} />

          <Route path="/hackathon/:id" element={<HackathonDetails />} />

          {/* Personal Dashboard Route */}
          <Route path="/mydashboard" element={<MyDashboard />} />

        </Routes>

      </div>
    </Router>
  );
}

export default App;