
const express = require("express");

const router = express.Router();

const {
	registerUser
} = require("../controllers/userController");

// Register a new customer
router.post("/register", registerUser);

module.exports = router;
