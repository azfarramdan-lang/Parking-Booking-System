const form = document.getElementById("bookingForm");

const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const booking = {

    name: document.getElementById("name").value,

    plateNumber: document.getElementById("plateNumber").value,

    slot: document.getElementById("slot").value,

    time: document.getElementById("time").value,

  };

  try {

    const response = await fetch("/api/bookings", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(booking),

    });

    const data = await response.json();

    message.innerText = data.message;

    form.reset();

  } catch (error) {

    message.innerText = "Server Error";

    console.log(error);

  }

});