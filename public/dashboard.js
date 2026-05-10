const bookingList = document.getElementById("bookingList");

async function loadBookings() {

  try {

    const response = await fetch("/api/bookings");

    const bookings = await response.json();

    bookingList.innerHTML = "";

    bookings.forEach((booking) => {

      bookingList.innerHTML += `
        <tr>
          <td>${booking.name}</td>
          <td>${booking.plateNumber}</td>
          <td>${booking.slot}</td>
          <td>${booking.time}</td>
        </tr>
      `;

    });

  } catch (error) {

    console.log(error);

  }

}

loadBookings();