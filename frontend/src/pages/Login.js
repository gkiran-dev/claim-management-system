import React, { useState } from "react";
import axios from "axios";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/api/auth/login`,
        { username }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);

      onLogin(response.data.role);
    } catch {
      alert("Invalid login");
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <input
        placeholder="Enter admin or agent"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button className="primary" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;