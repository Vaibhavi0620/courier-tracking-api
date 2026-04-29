const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Middleware (logging)
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Routes
const shipmentRoutes = require("./routes/shipmentRoutes");
app.use("/shipments", shipmentRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/courierDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});