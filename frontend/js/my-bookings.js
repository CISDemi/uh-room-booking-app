async function renderBookings() {
  const container = document.getElementById("bookings-list");
  try {
    const bookings = await getBookings();
    const rooms = await getRooms();
    container.replaceChildren();
    if (!bookings.length) {
      container.textContent = "No bookings yet. Book a room to get started!";
      return;
    }
    for (const booking of bookings) {
      const item = document.createElement("div");
      item.className = "booking-item";
      const details = document.createElement("div");
      const room = rooms.find(room => room.id === booking.roomId);
      const heading = document.createElement("h3");
      heading.textContent = room ? room.name : booking.roomId;
      details.appendChild(heading);
      for (const value of [booking.clubName, booking.date, `${booking.startTime} - ${booking.endTime}`, booking.purpose]) {
        const p = document.createElement("p");
        p.textContent = value;
        details.appendChild(p);
      }
      const button = document.createElement("button");
      button.textContent = "Cancel";
      button.dataset.id = booking.id;
      button.addEventListener("click", () => handleCancelClick(booking.id));
      item.append(details, button);
      container.appendChild(item);
    }
  } catch (error) { container.textContent = error.message; }
}
async function handleCancelClick(bookingId) {
  try {
    await deleteBooking(bookingId);
    await renderBookings();
  } catch (error) { alert(error.message); }
}
document.addEventListener("DOMContentLoaded", renderBookings);
