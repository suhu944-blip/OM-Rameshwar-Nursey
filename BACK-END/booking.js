const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  mobile: {
    type: String,
    required: true,
  },
  email: String,
  address: String,
  city: String,
  quantity: Number,
  plant: String,
  notes: String,
}, {
  timestamps: true,
});

module.exports = mongoose.model("Order", bookingSchema);
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
name: String,
mobile: String,
email: String,
subject: String,
message: String
});

module.exports = mongoose.model("Contact", contactSchema);