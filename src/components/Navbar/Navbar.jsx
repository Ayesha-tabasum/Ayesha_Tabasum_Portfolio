
import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <a href="#home" className="nav-logo">
        Ayesha<span>.</span>
      </a>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/skills">Skills</a>
        <a href="/projects">Projects</a>
        <a href="/contact">Contact</a>
      </div>

    </nav>
  );
};

export default Navbar;