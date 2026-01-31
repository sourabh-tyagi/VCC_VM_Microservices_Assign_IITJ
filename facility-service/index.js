const express = require("express");
const app = express();

const facilities = [
  { id: 1, name: "Fully Residential Hostels" },
  { id: 2, name: "Central Library & Digital Learning Hub" },
  { id: 3, name: "High-Speed Campus-Wide Wi-Fi & LAN" },
  { id: 4, name: "Advanced Academic & Research Laboratories" },
  { id: 5, name: "Air-Conditioned Dining Hall & Mess Facilities" },
  { id: 6, name: "Primary Health Centre" },
  { id: 7, name: "Indoor Sports Complex & Gymnasiums" },
  { id: 8, name: "Outdoor Sports Grounds & Courts" },
  { id: 9, name: "Student Clubs, Societies & Activity Spaces" },
  { id: 10, name: "24x7 Security & CCTV Surveillance" }
];

app.get("/AllFacilities", (req, res) => {
  res.json(facilities);
});

app.get("/facility/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const facility = facilities.find(f => f.id === id);

  if (!facility) {
    return res.status(404).json({ error: "Facility not found" });
  }
  res.json(facility);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Yay! Facility service running successfully on port 3000");
});
