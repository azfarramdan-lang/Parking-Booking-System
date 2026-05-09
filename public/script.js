// public/script.js

const form = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const plateNumber = document.getElementById("plate").value;

    const parkingSlot = document.getElementById("slot").value;

    const bookingTime = document.getElementById("bookingTime").value;

    const response = await fetch("/api/bookings", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            plateNumber,
            parkingSlot,
            bookingTime
        })

    });

    const data = await response.json();

    const li = document.createElement("li");

    li.innerHTML = `
        <strong>Name:</strong> ${data.booking.name}
        <br>

        <strong>Plate Number:</strong> ${data.booking.plateNumber}
        <br>

        <strong>Parking Slot:</strong> ${data.booking.parkingSlot}
        <br>

        <strong>Booking Time:</strong> ${data.booking.bookingTime}
    `;

    bookingList.appendChild(li);

    form.reset();

});