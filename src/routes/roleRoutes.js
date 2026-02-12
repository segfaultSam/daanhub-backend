const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/verifyToken");
const allowRoles = require("../middleware/roleMiddleware");

// ADMIN only
router.get(
  "/admin",
  verifyToken,
  allowRoles("admin"),
  (req, res) => {
    res.json({ message: "Admin access granted" });
  }
);

// DONOR only
router.get(
  "/donor",
  verifyToken,
  allowRoles("donor"),
  (req, res) => {
    res.json({ message: "Donor access granted" });
  }
);

// NGO only
router.get(
  "/ngo",
  verifyToken,
  allowRoles("ngo"),
  (req, res) => {
    res.json({ message: "NGO access granted" });
  }
);

module.exports = router;
