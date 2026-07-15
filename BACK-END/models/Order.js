const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    fullName: String,
    mobile: String,
    email: String,
    address: String,
    city: String,
    quantity: Number,
    plant: String,
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", bookingSchema);