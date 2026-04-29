const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
  status: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const shipmentSchema = new mongoose.Schema({
  trackingId: {
    type: String,
    unique: true
  },
  sender: String,
  receiver: String,
  status: {
    type: String,
    default: "created"
  },
  history: [historySchema]
});

module.exports = mongoose.model("Shipment", shipmentSchema);