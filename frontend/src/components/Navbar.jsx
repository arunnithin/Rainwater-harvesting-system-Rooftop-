import { Link, NavLink } from "react-router-dom";
import "../styling/Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        💧 RainHarvest
      </div>

      <nav className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/calculator">Calculator</NavLink>
        <NavLink to="/benefits">Benefits</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
