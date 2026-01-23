import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const user = { username, password, role };

    try {
      const response = await axios.post(
        "http://localhost:8081/user/login",
        user
      );

      const token = response.data.token;
      const role = response.data.role;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      if (role === "ROLE_USER") {
        navigate("/admin-dashboard");
      } else {
        navigate("/emp-dashboard");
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
    <div className="login-wrapper">
      <div className="login-glass-card">

        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Login to CrewBoard</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="login-actions">
            <button
              type="button"
              className="btn-class outline-class"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>

            <button type="submit" className="btn-class primary-class">
              Login
            </button>
          </div>
        </form>

      
      </div>
     {message && (
  <div className="toast-container position-fixed top-0  end-0 p-3">
    <div
      id="loginToast"
      className="toast show"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div className="toast-header d-flex text-justify">
        <img src="./human.png" style={{width:"20px", paddingRight:"5px"}} ></img>
        <strong className="me-auto">CrewBoard</strong>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="toast"
          aria-label="Close"
          onClick={()=>{setMessage("")}}
        ></button>
      </div>
      <div className="toast-body text-danger text-md-center">
       <b> {message}</b>
      </div>
    </div>
  </div>
)}

    </div>
  );
}

export default Login;
