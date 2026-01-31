const express = require("express");
const axios = require("axios");

const app = express();

app.get("/student-info", async (req, res) => {
  try {
    const response = await axios.get("http://10.0.0.2:3000/AllFacilities");
    res.json({
      student: "IIT Jodhpur Student",
      campusFacilities: response.data
    });
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch campus facilities" });
  }
});

app.listen(4000, "0.0.0.0", () => {
  console.log("Yay! Student service running successfully on port 4000");
});