import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">🎓 CertifyChain</div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/admin">Issuer</Link></li>
        <li><Link to="/student">Student</Link></li>
        <li><Link to="/verifier">Verifier</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
