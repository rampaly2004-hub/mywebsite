import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">Volatus Aerospace</div>
      <nav>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About Us</a></li>
          <li>
            <a href="/divisions">Divisions</a>
            <ul className="dropdown">
              <li><a href="/drone-services">Drone Services</a></li>
              <li><a href="/training">Training Academy</a></li>
              <li><a href="/aerospace">Aerospace Solutions</a></li>
            </ul>
          </li>
          <li><a href="/careers">Careers</a></li>
          <li><a href="/contact">Contact Us</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;