const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const scenarios = {
  A: {
    label: "Perfect Cooling",
    temperature_celsius: 3,
    battery_level_percent: 95,
    door_status: "closed",
    risk_score: 0.2,
  },
  B: {
    label: "Warning Heat Rise",
    temperature_celsius: 8,
    battery_level_percent: 60,
    door_status: "closed",
    risk_score: 0.7,
  },
  C: {
    label: "System Failure",
    temperature_celsius: 14,
    battery_level_percent: 15,
    door_status: "open",
    risk_score: 0.96,
  },
};

app.get("/", (req, res) => {
  res.send("EcoCold Demo API running");
});

app.post("/simulate", (req, res) => {
  const { scenario } = req.body;

  if (!scenario || !scenarios[scenario]) {
    return res.status(400).json({ error: "Invalid scenario" });
  }

  const data = scenarios[scenario];

  let alert = "none";
  if (data.risk_score > 0.9) alert = "SMS SENT";
  else if (data.risk_score >= 0.45) alert = "WARNING";

  res.json({
    scenario: data.label,
    ...data,
    alert,
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
