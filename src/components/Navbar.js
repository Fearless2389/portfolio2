import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <NavLink to="/" className="nav-logo">
          <span className="logo-bracket">[</span>
          <span className="logo-name">AN</span>
          <span className="logo-bracket">]</span>
        </NavLink>

        <div className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="link-num">01.</span>
            <span className="link-text">Home</span>
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="link-num">02.</span>
            <span className="link-text">Projects</span>
          </NavLink>
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          <span className="status-text">Available for internships</span>
        </div>
      </div>
    </nav>
  );
}
