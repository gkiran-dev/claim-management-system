import React, { useState } from "react";
import ClaimsList from "./pages/ClaimsList";
import CreateClaim from "./pages/CreateClaim";
import Login from "./pages/Login";
import "./App.css";


function App() {
  const [refresh, setRefresh] = useState(false);
  const [role, setRole] = useState(localStorage.getItem("role"));

  const triggerRefresh = () => {
    setRefresh(!refresh);
  };

  const handleLogin = (userRole) => {
    setRole(userRole);
  };

  const logout = () => {
    localStorage.clear();
    setRole(null);
  };

  if (!role) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <h1 className="app-title">Claims Management System</h1>
      <div className="logout-container">
        <span>Logged in as: {role}</span>
        <button className="secondary" onClick={logout}>
          Logout
        </button>
      </div>
      {
        role === "Agent" && 
        <div className="card">        
          <CreateClaim onClaimCreated={triggerRefresh} />
        </div>
      }
      <div className="card">
        <ClaimsList refresh={refresh} />
      </div>
    </div>
  );
}

export default App;