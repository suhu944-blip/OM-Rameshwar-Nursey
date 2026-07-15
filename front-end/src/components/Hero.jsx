// Hero / landing banner section.
import React from "react";
import heroImg from "../assets/hero-nursery.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero-overlay" />
      <div className="container hero-content">
        <h1>Welcome to OM Rameshwer Nursery</h1>
        <p className="hero-sub">Bringing Nature Closer to Your Home</p>
        <p className="hero-desc">
          Discover a wide range of healthy, high-quality plants and complete
          gardening solutions for your home and garden.
        </p>
        <div className="hero-buttons">
          <a href="#shop" className="btn btn-primary">
            Shop Now
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
