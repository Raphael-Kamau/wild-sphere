import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';
{/* WildlifeNavbar.tsx */ }

const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar px-3">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src={logo} alt="WildSphere Logo" width="40" height="40" className="me-2" />
          <span className="fw-bold text-light">WildSphere</span>
        </Link>
        <button
            title='Toggle navigation'
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item"><Link className="nav-link text-light" to="#explore">Explore</Link></li>
            <li className="nav-item"><Link className="nav-link text-light" to="#campaigns">Campaigns</Link></li>
            <li className="nav-item"><Link className="nav-link text-light" to="#dashboard">Dashboard</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
