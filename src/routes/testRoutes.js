const express = require("express");
const router = express.Router();

// test API
router.get("/test", (req, res) => {
  res.json({
    message: "API working perfectly 🚀"
  });
});

module.exports = router;
