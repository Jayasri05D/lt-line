// App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import { FaBolt, FaEdit, FaList, FaSignOutAlt } from "react-icons/fa";

// --- Navbar ---
function Navbar({ onLogout }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px", backgroundColor: "#0066CC", color: "white" }}>
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/post-details" style={{ color: "white", textDecoration: "none", display: "flex", alignItems: "center", gap: 5 }}>
          <FaEdit /> Post Details
        </Link>
        <Link to="/view-faults" style={{ color: "white", textDecoration: "none", display: "flex", alignItems: "center", gap: 5 }}>
          <FaList /> View Faults
        </Link>
      </div>
      <button onClick={onLogout} style={{ background: "transparent", border: "none", color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
        <FaSignOutAlt /> Logout
      </button>
    </nav>
  );
}

// --- Login ---
function Login({ onLogin }) {
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!employeeId.trim() || !password.trim()) {
      alert("Please enter Employee ID and password");
      return;
    }
    localStorage.setItem("employeeId", employeeId);
    onLogin(employeeId);
    navigate("/post-details");
  };

  return (
    <div style={{ textAlign: "center", paddingTop: 50 }}>
      <FaBolt size={50} color="#0066CC" />
      <h1>KSEB Lineman</h1>
      <div style={{ maxWidth: 400, margin: "20px auto", padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
        <h2 style={{ color: "#0066CC" }}>Login</h2>
        <input placeholder="Employee ID" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }} />
        <input placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" style={{ width: "100%", padding: 10, marginBottom: 10 }} />
        <button onClick={handleLogin} style={{ width: "100%", padding: 12, backgroundColor: "#0066CC", color: "white", border: "none", borderRadius: 8 }}>
          Login
        </button>
      </div>
    </div>
  );
}

// --- Post Details ---
function PostDetails() {
  const [meterId, setMeterId] = useState("");
  const [feederId, setFeederId] = useState("");
  const [substationId, setSubstationId] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude.toFixed(6));
        setLongitude(position.coords.longitude.toFixed(6));
        alert("Location fetched successfully");
      },
      () => {
        alert("Unable to fetch location");
      }
    );
  };

  const savePost = () => {
    if (!meterId.trim()) {
      alert("Please enter Meter ID");
      return;
    }
    const posts = JSON.parse(localStorage.getItem("posts") || "[]");
    posts.unshift({
      id: Date.now(),
      meterId,
      feederId,
      substationId,
      latitude,
      longitude,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("posts", JSON.stringify(posts));
    setMeterId("");
    setFeederId("");
    setSubstationId("");
    setLatitude("");
    setLongitude("");
    alert("Post saved successfully");
  };

  return (
    <div style={{ maxWidth: 500, margin: "20px auto", padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
      <h2 style={{ color: "#0066CC" }}>Post Details</h2>
      <input placeholder="Meter ID" value={meterId} onChange={(e) => setMeterId(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }} />
      <input placeholder="Feeder ID" value={feederId} onChange={(e) => setFeederId(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }} />
      <input placeholder="Substation ID" value={substationId} onChange={(e) => setSubstationId(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }} />
      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <input placeholder="Latitude" value={latitude} onChange={(e) => setLatitude(e.target.value)} style={{ flex: 1, padding: 10 }} />
        <input placeholder="Longitude" value={longitude} onChange={(e) => setLongitude(e.target.value)} style={{ flex: 1, padding: 10 }} />
      </div>
      <button onClick={getLocation} style={{ width: "100%", padding: 12, backgroundColor: "#009688", color: "white", border: "none", borderRadius: 8, marginBottom: 10 }}>
        Get Current Location
      </button>
      <button onClick={savePost} style={{ width: "100%", padding: 12, backgroundColor: "#0066CC", color: "white", border: "none", borderRadius: 8 }}>
        Submit
      </button>
    </div>
  );
}

// --- View Faults ---
function ViewFaults() {
  const [faults, setFaults] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("faults");
    if (raw) {
      setFaults(JSON.parse(raw));
    } else {
      const mock = [
        { id: "f1", title: "Fault at Pole 12", desc: "Line down, reported 10:20", location: "Lat:10, Long:76" },
        { id: "f2", title: "Voltage Fluctuation", desc: "Intermittent spikes", location: "Lat:11, Long:75" },
      ];
      setFaults(mock);
      localStorage.setItem("faults", JSON.stringify(mock));
    }
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2 style={{ color: "#0066CC" }}>Reported Faults</h2>
      {faults.map((f) => (
        <div key={f.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 10, marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <FaBolt color="#CC0000" />
            <strong>{f.title}</strong>
          </div>
          <p>{f.desc}</p>
          <small>{f.location}</small>
        </div>
      ))}
    </div>
  );
}

// --- Main App ---
export default function App() {
  const [employeeId, setEmployeeId] = useState(localStorage.getItem("employeeId") || "");

  const handleLogout = () => {
    localStorage.removeItem("employeeId");
    setEmployeeId("");
  };

  return (
    <Router>
      {employeeId ? (
        <>
          <Navbar onLogout={handleLogout} />
          <Routes>
            <Route path="/post-details" element={<PostDetails />} />
            <Route path="/view-faults" element={<ViewFaults />} />
            <Route path="*" element={<Navigate to="/post-details" />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path="/*" element={<Login onLogin={setEmployeeId} />} />
        </Routes>
      )}
    </Router>
  );
}
