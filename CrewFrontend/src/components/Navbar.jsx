// src/components/Navbar.jsx
import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({role}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark sticky-top">
      <div className="container-fluid justify-content-between">
        <span className="navbar-brand fw-bold">CrewBoard {role}</span>
        <button className="btn btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
