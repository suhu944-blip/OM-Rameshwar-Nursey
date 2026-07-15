// Sticky navigation bar with smooth-scroll links.
import React, { useState } from "react";

function Navbar() {
  // Track whether mobile menu is open
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#shop", label: "Shop" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact Us" },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="logo">
          <span className="logo-icon">🌿</span>
          <span className="logo-text">
            OM Rameshwer <small>Nursery</small>
          </span>
        </a>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
    </header>
  );
}

export default Navbar;
