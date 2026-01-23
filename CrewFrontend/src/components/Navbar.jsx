import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="glass-navbar">
      <div className="nav-content-wrapper">
        <div className="nav-left">
          <div className="role-indicator">
            <span className="pulse-dot"></span>
            <span className="role-text">{role} Portal</span>
          </div>
        </div>

        <div className="nav-left d-flex">
          <div className="user-profile-brief me-3">
            <div className="user-details text-end d-none me-1 d-md-block">
              <p className="user-name mb-0">Administrator</p>
              <small className="user-status">Online</small>
            </div>
          </div>
          <button className="logout-glass-btn" onClick={handleLogout}>
            <span>Logout</span>
            <i className="bi bi-box-arrow-right ms-2"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;