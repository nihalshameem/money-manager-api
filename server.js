const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./config/database");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Import routes
const transactionRoutes = require("./routes/transactions");
app.use("/api/transactions", transactionRoutes);

// Test DB connection
db.sync().then(() => console.log("Database connected"));

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
