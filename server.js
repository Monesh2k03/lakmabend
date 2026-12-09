
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/users", userRoutes);

// Root endpoint
app.get("/", (req, res) => {
	res.status(200).json({
		success: true,
		message: "Welcome to Lakma Grocery API"
	});
});

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
	try {
		await connectDB();

		app.listen(PORT, () => {
			console.log(`Lakma server running on port ${PORT}`);
		});
	} catch (error) {
		console.error("Server startup error:", error);
		process.exit(1);
	}
};

startServer();
