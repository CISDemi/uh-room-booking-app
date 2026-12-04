async function populateRoomSelect() {
  const select = document.getElementById("room-select");
  try {
    const rooms = await getRooms();
    for (const room of rooms) {
      const option = document.createElement("option");
      option.value = room.id;
      option.textContent = room.name;
      select.appendChild(option);
    }
  } catch (error) {
    document.getElementById("form-status").textContent = error.message;
  }
}
async function handleBookingSubmit(event) {
  event.preventDefault();
  const statusEl = document.getElementById("form-status");
  const bookingData = Object.fromEntries(new FormData(event.target));
  try {
    await createBooking(bookingData);
    statusEl.textContent = "Booking created successfully!";
    statusEl.className = "status-message success";
    event.target.reset();
  } catch (error) {
    statusEl.textContent = error.message;
    statusEl.className = "status-message error";
  }
}
document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document.getElementById("booking-form").addEventListener("submit", handleBookingSubmit);
});
