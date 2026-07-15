import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setSent(true);
        setForm({
          name: "",
          mobile: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        alert("Failed to send message");
      }
    } catch (error) {
      console.log(error);
      alert("Server error");
    }

    setLoading(false);
  }

  return (
    <section id="contact" className="contact section">
      <div className="container contact-grid">
        <div className="contact-info">
          <h2 className="section-title">Contact Us</h2>
          <p>We would love to hear from you. Reach out anytime!</p>

          <ul className="info-list">
            <li><strong>📍 Address:</strong> OM Rameshwer Nursery, Vasad, Anand - 388305, Gujarat, India</li>
            <li><strong>📞 Phone:</strong> +91 - 6355155078</li>
            <li><strong>✉ Email:</strong> info@omrameshwernursery.com</li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {sent && (
            <div className="success-msg">
              ✅ Message sent successfully!
            </div>
          )}

          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input name="mobile" placeholder="Mobile Number" value={form.mobile} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required />

          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;