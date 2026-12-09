
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Register a new customer
const registerUser = async (req, res) => {
	try {
		const { name, email, password, phone } = req.body;

		// Validate required fields
		if (!name || !email || !password || !phone) {
			return res.status(400).json({
				success: false,
				message: "Please provide all required fields"
			});
		}

		// Check whether email already exists
		const normalizedEmail = email.trim().toLowerCase();

		const existingUser = await User.findOne({
			email: normalizedEmail
		});

		if (existingUser) {
			return res.status(409).json({
				success: false,
				message: "Email is already registered"
			});
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(password, 10);

		// Create customer account
		const user = await User.create({
			name,
			email: normalizedEmail,
			password: hashedPassword,
			phone,
			role: "customer"
		});

		// Send response without password
		return res.status(201).json({
			success: true,
			message: "User registered successfully",
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				phone: user.phone,
				role: user.role,
				createdAt: user.createdAt
			}
		});

	} catch (error) {
		console.error("User registration error:", error);

		// Handle duplicate email index errors
		if (error.code === 11000) {
			return res.status(409).json({
				success: false,
				message: "Email is already registered"
			});
		}

		return res.status(500).json({
			success: false,
			message: "Something went wrong during registration"
		});
	}
};

module.exports = {
	registerUser
};
