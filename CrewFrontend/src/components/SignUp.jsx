import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Signup.css";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const user = { username, password, role };

    try {
      const response = await axios.post(
        "http://localhost:8081/user/signup",
        user
      );

      if (response.status === 201) {
        alert("Sign up successful!");
        navigate("/login");
      }
    } catch (error) {
      setMessage(
        error.response
          ? "Error: " + error.response.data
          : "Network error: " + error.message
      );
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-glass-card">

        <h2 className="signup-title">Create Account</h2>
        <p className="signup-subtitle">Join CrewBoard</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="signup-actions">
            <button
              type="button"
              className="btn-class outline-class"
            
              onClick={() => navigate("/login")}
            >
              Login
            </button>

            <button type="submit" className="btn-class primary-class">
              Sign Up
            </button>
          </div>
        </form>

        {message && <p className="signup-message">{message}</p>}
      </div>
    </div>
  );
}

export default Signup;
