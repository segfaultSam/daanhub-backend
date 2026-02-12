const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/verifyToken");
const allowRoles = require("../middleware/roleMiddleware");
const {
  createDonation,
  getMyDonations,
  getAllDonations,
} = require("../controllers/donationController");

// Donor creates donation
router.post(
  "/",
  verifyToken,
  allowRoles("donor"),
  createDonation
);

// Donor views own donations
router.get(
  "/my",
  verifyToken,
  allowRoles("donor"),
  getMyDonations
);

// Admin views all donations
router.get(
  "/all",
  verifyToken,
  allowRoles("admin"),
  getAllDonations
);

module.exports = router;
