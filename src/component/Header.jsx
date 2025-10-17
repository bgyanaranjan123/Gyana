import React, { useState } from "react";
import "./Header.css";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  // Track current path to highlight active nav
  const location = useLocation();

  React.useEffect(() => {
    setActiveLink(location.pathname);
    setMenuOpen(false); // close menu on route change (optional)
  }, [location]);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Link
            to="/"
            className={activeLink === "/" ? "active" : ""}
            onClick={() => setActiveLink("/")}
          >
            Computer Zone
          </Link>
        </div>

        {/* Desktop / Mobile Nav */}
        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          <Link
            to="/"
            className={activeLink === "/" ? "active" : ""}
            onClick={() => setActiveLink("/")}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={activeLink === "/about" ? "active" : ""}
            onClick={() => setActiveLink("/about")}
          >
            About
          </Link>
          <Link
            to="/product"
            className={activeLink === "/product" ? "active" : ""}
            onClick={() => setActiveLink("/product")}
          >
            Product
          </Link>
          <Link
            to="/services"
            className={activeLink === "/services" ? "active" : ""}
            onClick={() => setActiveLink("/services")}
          >
            Services
          </Link>
          <Link
            to="/contact"
            className={activeLink === "/contact" ? "active" : ""}
            onClick={() => setActiveLink("/contact")}
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}
