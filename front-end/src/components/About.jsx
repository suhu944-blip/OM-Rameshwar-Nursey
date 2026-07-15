// About Us section with image on the left and text on the right.
import React from "react";
import aboutImg from "../assets/about-nursery.jpg";

function About() {
  const services = [
    "Flowering Plants",
    "Indoor Plants",
    "Outdoor Plants",
    "Decorative Plants",
    "Gardening Guidance",
  ];

  return (
    <section id="about" className="about section">
      <div className="container about-grid">
        <div className="about-image">
          <img src={aboutImg} alt="OM Rameshwer Nursery" />
        </div>
        <div className="about-text">
          <h2 className="section-title">About Us</h2>
          <p>
            OM Rameshwer Nursery has been serving customers for over{" "}
            <strong>3 years</strong> and is recognized as one of the trusted
            nurseries in Vasad and surrounding areas.
          </p>
          <p>We provide:</p>
          <ul className="service-list">
            {services.map((s) => (
              <li key={s}>🌱 {s}</li>
            ))}
          </ul>
          <p>
            Our mission is to help people create greener and healthier living
            spaces through high-quality plants and excellent customer service.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
