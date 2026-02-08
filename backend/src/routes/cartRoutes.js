const express = require("express");
const validateCart = require("../middleware/validateCart");

const router = express.Router();

// In-memory cart
let cart = [];

router.post("/", validateCart, (req, res) => {
  cart.push(req.body);
  res.json({
    message: "Item added to cart",
    cart
  });
});

module.exports = router;
