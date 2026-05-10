require("dotenv").config();

console.log(process.env.MONGO_URI);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const Booking = require("./models/Booking");
const app = express();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));


app.post("/api/bookings", async (req, res) => {

  try {

    const booking = new Booking(req.body);

    await booking.save();

    res.json({
      message: "Booking Successful!",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

});

app.get("/api/bookings", async (req, res) => {

  try {

    const bookings = await Booking.find();

    res.json(bookings);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});