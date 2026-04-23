import React from "react";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">My WebSite</h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Gallery</li>
        <li>Contact</li>
      </ul>

      <button className="btn">Send Message</button>
    </nav>
  );
};

export default NavBar;
