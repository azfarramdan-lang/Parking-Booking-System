const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const plateNumber = document.getElementById("plateNumber").value;
  const slot = document.getElementById("slot").value;
  const time = document.getElementById("time").value;

  const bookingData = {
    name,
    plateNumber,
    slot,
    time,
  };

  try {

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingData),
    });

    const data = await response.json();

    alert(data.message);

    window.location.href = "/dashboard.html";

  } catch (error) {

    console.log(error);

    alert("Booking Failed");

  }

});