import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <div className="logo-icon">♡</div>
        <span>MediCare</span>
      </div>

      <div className="nav-buttons">

        <Link to="/" className="nav-btn">
          Home
        </Link>

        <Link to="/login" className="nav-btn">
          Log In
        </Link>

        <Link to="/register" className="nav-btn">
          Sign Up
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;