const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

router.get("/", (req, res) => {
  res.json(readData("bookings.json"));
});

router.post("/", (req, res) => {
  const { roomId, clubName, date, startTime, endTime, purpose = "" } = req.body || {};
  if (![roomId, clubName, date, startTime, endTime].every(value => typeof value === "string" && value.trim())) {
    return res.status(400).json({ error: "Please complete all required fields." });
  }
  if (!readData("rooms.json").some(room => room.id === roomId)) {
    return res.status(400).json({ error: "Invalid room." });
  }
  if (endTime <= startTime) return res.status(400).json({ error: "End time must be after start time." });
  const bookings = readData("bookings.json");
  const booking = { id: require("crypto").randomUUID(), roomId, clubName, date, startTime, endTime, purpose };
  bookings.push(booking);
  writeData("bookings.json", bookings);
  res.status(201).json(booking);
});

router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");
  const updated = bookings.filter(booking => booking.id !== req.params.id);
  if (updated.length === bookings.length) return res.status(404).json({ error: "Booking not found" });
  writeData("bookings.json", updated);
  res.json({ message: "Booking canceled" });
});
module.exports = router;
