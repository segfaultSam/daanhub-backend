const express = require("express");

const authRoutes = require("./src/routes/authRoutes");
const protectedRoutes = require("./src/routes/protectedRoutes");
const roleRoutes = require("./src/routes/roleRoutes");
const donationRoutes = require("./src/routes/donationRoutes");
const ngoRoutes = require("./src/routes/ngoRoutes");

const app = express();

// 🔹 Middleware
app.use(express.json());

// 🔹 Test Route (Optional but useful)
app.get("/", (req, res) => {
  res.send("DaanHub API Running...");
});

// 🔹 Routes
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/ngo", ngoRoutes);

// 🔹 Export
module.exports = app;
