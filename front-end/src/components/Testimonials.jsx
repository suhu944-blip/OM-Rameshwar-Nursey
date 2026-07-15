// Customer testimonials with a simple carousel (Prev / Next buttons).
import React, { useState } from "react";

const reviews = [
  {
    name: "Rahul Patel",
    city: "Vadodara",
    text: "Excellent quality plants and great customer service. Highly recommended.",
  },
  {
    name: "Priya Shah",
    city: "Anand",
    text: "Bought many indoor plants. All are healthy and growing beautifully!",
  },
  {
    name: "Kiran Desai",
    city: "Vasad",
    text: "Best nursery in town. The owner gives genuine gardening advice.",
  },
  {
    name: "Meera Joshi",
    city: "Borsad",
    text: "Loved their rose and jasmine plants. Lovely fragrance at home now.",
  },
  {
    name: "Anil Mehta",
    city: "Nadiad",
    text: "Affordable prices and great variety of plants. Will visit again.",
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);

  function prev() {
    setIndex((index - 1 + reviews.length) % reviews.length);
  }
  function next() {
    setIndex((index + 1) % reviews.length);
  }

  const r = reviews[index];

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <h2 className="section-title center">What Our Customers Say</h2>

        <div className="testimonial-card">
          <div className="stars">⭐⭐⭐⭐⭐</div>
          <p className="quote">“{r.text}”</p>
          <p className="author">
            — {r.name}, {r.city}
          </p>
        </div>

        <div className="testimonial-controls">
          <button className="btn btn-outline" onClick={prev}>
            ← Prev
          </button>
          <span className="dots">
            {reviews.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </span>
          <button className="btn btn-outline" onClick={next}>
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
