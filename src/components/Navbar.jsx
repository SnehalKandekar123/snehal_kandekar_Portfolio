import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar(){
  const linkClass = ({isActive}) => isActive ? "nav-link active" : "nav-link";
  return (
    <header className="navbar">
      <div className="container nav-wrap">
        <Link to="/" className="brand">Snehal Kandekar<span></span></Link>
        <nav className="nav">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/skills" className={linkClass}>Skills</NavLink>
          <NavLink to="/projects" className={linkClass}>Projects</NavLink>
          <NavLink to="/experience" className={linkClass}>Experience</NavLink>
          <NavLink to="/education" className={linkClass}>Education</NavLink>
          {/* <NavLink to="/contact" className={linkClass}>Contact</NavLink> */}
        </nav>
      </div>
    </header>
  );
}
