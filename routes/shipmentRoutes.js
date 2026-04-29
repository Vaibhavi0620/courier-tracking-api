const express = require("express");
const router = express.Router();
const Shipment = require("../models/Shipment");

// Status flow
const statusFlow = [
  "created",
  "picked-up",
  "in-transit",
  "out-for-delivery",
  "delivered"
];

// Generate tracking ID
function generateTrackingId() {
  return "TRK" + Math.floor(Math.random() * 1000000);
}

// 🚀 Create Shipment
router.post("/", async (req, res) => {
  try {
    const { sender, receiver } = req.body;

    const shipment = new Shipment({
      trackingId: generateTrackingId(),
      sender,
      receiver,
      status: "created",
      history: [{ status: "created" }]
    });

    await shipment.save();
    res.json(shipment);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔍 Get All Shipments
router.get("/", async (req, res) => {
  const shipments = await Shipment.find();
  res.json(shipments);
});

// 📦 Get Shipment by Tracking ID
router.get("/:trackingId", async (req, res) => {
  const shipment = await Shipment.findOne({
    trackingId: req.params.trackingId
  });

  if (!shipment) {
    return res.status(404).json({ message: "Not found" });
  }

  res.json(shipment);
});

// 🔄 Update Status
router.put("/:trackingId/status", async (req, res) => {
  const { status } = req.body;

  const shipment = await Shipment.findOne({
    trackingId: req.params.trackingId
  });

  if (!shipment) {
    return res.status(404).json({ message: "Not found" });
  }

  const currentIndex = statusFlow.indexOf(shipment.status);
  const nextIndex = statusFlow.indexOf(status);

  // Validate flow (no skipping)
  if (nextIndex !== currentIndex + 1) {
    return res.status(400).json({
      message: "Invalid status transition"
    });
  }

  shipment.status = status;
  shipment.history.push({ status });

  await shipment.save();

  res.json(shipment);
});

// ❌ Delete Shipment
router.delete("/:trackingId", async (req, res) => {
  await Shipment.findOneAndDelete({
    trackingId: req.params.trackingId
  });

  res.json({ message: "Deleted successfully" });
});

module.exports = router;