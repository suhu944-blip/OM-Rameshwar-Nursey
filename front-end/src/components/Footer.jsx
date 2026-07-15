// Professional footer with quick links and social icons.
import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-logo">🌿 OM Rameshwer Nursery</h3>
          <p>
            Bringing nature closer to your home with healthy plants and
            gardening solutions.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About Us</a>
            </li>
            <li>
              <a href="#shop">Shop</a>
            </li>
            <li>
              <a href="#testimonials">Testimonials</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Address</h4>
          <p>OM Rameshwer Nursery,</p>
          <p>Vasad, Anand - 388305, Gujarat</p>

          <h4 style={{ marginTop: "1rem" }}>Follow Us</h4>
          <div className="socials">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="WhatsApp">💬</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 OM Rameshwer Nursery. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
