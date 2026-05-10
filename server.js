const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

let bookings = [];

app.post("/api/bookings", (req, res) => {

  const booking = req.body;

  bookings.push(booking);

  res.json({
    message: "Booking Successful!",
  });

});

app.get("/api/bookings", (req, res) => {

  res.json(bookings);

});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});