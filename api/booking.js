const mongoose = require("mongoose");

let isConnected = false;

async function connectDB() {

  if (isConnected) return;

  await mongoose.connect(process.env.MONGO_URI);

  isConnected = true;

}

const bookingSchema = new mongoose.Schema({

  name: String,
  plateNumber: String,
  slot: String,
  time: String,

});

const Booking =
  mongoose.models.Booking ||
  mongoose.model("Booking", bookingSchema);

module.exports = async (req, res) => {

  await connectDB();

  if (req.method === "GET") {

    const bookings = await Booking.find();

    return res.status(200).json(bookings);

  }

  if (req.method === "POST") {

    const booking = await Booking.create(req.body);

    return res.status(201).json({
      message: "Booking Successful",
      booking,
    });

  }

  res.status(405).json({
    message: "Method Not Allowed",
  });

};