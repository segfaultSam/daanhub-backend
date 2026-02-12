const express = require("express");
const router = express.Router();

const { getNgoDonations, updateDonationStatus } = require("../controllers/ngoController");
const verifyToken = require("../middleware/verifyToken");
const authorizeRoles = require("../middleware/authorizeRoles");

// NGO only routes
router.get(
  "/donations",
  verifyToken,
  authorizeRoles("ngo"),
  getNgoDonations
);

router.patch(
  "/donations/:id",
  verifyToken,
  authorizeRoles("ngo"),
  updateDonationStatus
);

module.exports = router;

