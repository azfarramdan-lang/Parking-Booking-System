const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  plateNumber: {
    type: String,
    required: true,
  },

  slot: {
    type: String,
    required: true,
  },

  time: {
    type: String,
    required: true,
  },

}, {
  timestamps: true,
});

module.exports = mongoose.model("Booking", bookingSchema);