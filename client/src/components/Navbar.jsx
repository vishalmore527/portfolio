import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav-wrap">
      <div className="navbar">
        <NavLink to="/" className="logo">Vishal More</NavLink>
        <nav>
          <div className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/certificates">Certificates</NavLink>
          </div>
          <NavLink to="/contact" className="nav-contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}