const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");

router.get("/me", verifyToken, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});

module.exports = router;
