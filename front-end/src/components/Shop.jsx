import React, { useState } from "react";

const plants = [
  {
    id: 1,
    name: "Rose Plant",
    image: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?w=600",
    short: "Beautiful red blooms for your garden.",
    price: 150,
    description:
      "Classic rose plant with vibrant red flowers. Perfect for gardens, balconies, and gifting.",
    care: "Prune regularly. Use fertilizer once a month.",
    water: "Water daily in summer, alternate days in winter.",
    sunlight: "Needs 5-6 hours of direct sunlight.",
  },
  {
    id: 2,
    name: "Hibiscus Plant",
    image:
      "https://houseplantslove.com/wp-content/uploads/2023/12/Hibiscus-grow-and-care-Temperatures-water-fertilizer-Problems-Pruning-768x439.jpg",
    short: "Bright, large tropical flowers.",
    price: 180,
    description:
      "Tropical hibiscus with large colorful flowers. Attracts butterflies.",
    care: "Trim old branches every season.",
    water: "Water every 1-2 days.",
    sunlight: "Full sun preferred.",
  },
  {
    id: 3,
    name: "Marigold Plant",
    image:
      "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&auto=format&fit=crop",
    short: "Cheerful yellow & orange flowers.",
    price: 80,
    description: "Easy to grow marigold — great for festivals and decoration.",
    care: "Remove dry flowers regularly.",
    water: "Water once a day.",
    sunlight: "Full sunlight.",
  },
  {
    id: 4,
    name: "Jasmine Plant",
    image:
      "https://www.hobbyplants.com/wp-content/uploads/2020/04/Jasmine-Plant-flowers-e1588144997420.jpg",
    short: "Fragrant white flowers.",
    price: 150,
    description:
      "Beautiful jasmine plant with sweet-smelling flowers.",
    care: "Prune lightly after flowering.",
    water: "Keep soil slightly moist.",
    sunlight: "Needs 4–6 hours of sunlight.",
  },
  {
    id: 5,
    name: "Tulsi Plant",
    image:
      "https://img.freepik.com/premium-photo/tulsi-plant-holy-basil-plant-often-worshipped-adorned-festivals-indian-background_1279578-20878.jpg?w=996",
    short: "Sacred and medicinal herb.",
    price: 120,
    description:
      "Tulsi (Holy Basil) is a sacred medicinal plant.",
    care: "Prune regularly.",
    water: "Water daily.",
    sunlight: "4–6 hours sunlight.",
  },
  {
    id: 6,
    name: "Aloe Vera Plant",
    image:
      "https://img.freepik.com/premium-photo/aloe-vera-plant-pot-plant-flowerpot_744017-312.jpg",
    short: "Medicinal succulent plant.",
    price: 200,
    description:
      "Aloe Vera used for skin and health benefits.",
    care: "Well-drained soil.",
    water: "Water weekly.",
    sunlight: "Indirect sunlight.",
  },
  {
    id: 7,
    name: "Areca Palm",
    image:
      "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=600",
    short: "Elegant indoor air purifier.",
    price: 450,
    description:
      "Beautiful indoor plant that purifies air.",
    care: "Clean leaves monthly.",
    water: "Twice a week.",
    sunlight: "Indirect light.",
  },
];

function Shop() {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    quantity: 1,
    notes: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          plant: selected.name,
          plantId: selected.id,
          price: selected.price,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);

        setForm({
          fullName: "",
          mobile: "",
          email: "",
          address: "",
          city: "",
          quantity: 1,
          notes: "",
        });
      } else {
        alert("Order failed");
      }
    } catch (error) {
      console.log(error);
      alert("Server error");
    }

    setLoading(false);
  }

  function closeModal() {
    setSelected(null);
    setSubmitted(false);
  }

  return (
    <section id="shop" className="shop section">
      <div className="container">
        <h2 className="section-title center">Our Shop</h2>

        <div className="plant-grid">
          {plants.map((p) => (
            <div key={p.id} className="plant-card">
              <div
                className="plant-img"
                style={{ backgroundImage: `url(${p.image})` }}
              />

              <div className="plant-body">
                <h3>{p.name}</h3>
                <p className="plant-short">{p.short}</p>

                <div className="plant-row">
                  <span className="plant-price">₹{p.price}</span>

                  <button
                    className="btn btn-small"
                    onClick={() => setSelected(p)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {selected && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ✕
            </button>

            {submitted ? (
              <div className="success-box">
                <h3>Order Booked Successfully 🎉</h3>
                <button className="btn btn-primary" onClick={closeModal}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="modal-top">
                  <img src={selected.image} alt={selected.name} />

                  <div>
                    <h3>{selected.name}</h3>
                    <p>{selected.description}</p>

                    <ul className="care-list">
                      <li><strong>Care:</strong> {selected.care}</li>
                      <li><strong>Water:</strong> {selected.water}</li>
                      <li><strong>Sunlight:</strong> {selected.sunlight}</li>
                    </ul>

                    <p className="plant-price big">₹{selected.price}</p>
                  </div>
                </div>

                <h4 className="form-title">Book Your Order</h4>

                <form className="order-form" onSubmit={handleSubmit}>
                  <input
                    name="fullName"
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                  />
                  <input
                    name="mobile"
                    placeholder="Mobile Number"
                    value={form.mobile}
                    onChange={handleChange}
                    required
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                  <input
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    required
                  />
                  <input
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleChange}
                    className="span-2"
                    required
                  />
                  <input
                    name="quantity"
                    type="number"
                    min="1"
                    value={form.quantity}
                    onChange={handleChange}
                    required
                  />
                  <textarea
                    name="notes"
                    placeholder="Additional Notes"
                    value={form.notes}
                    onChange={handleChange}
                    className="span-2"
                  />

                  <button
                    type="submit"
                    className="btn btn-primary span-2"
                    disabled={loading}
                  >
                    {loading ? "Booking..." : "Book Order"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Shop;