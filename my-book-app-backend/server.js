const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// connect database
connectDB();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api", require("./routes/bookRoutes"));

// server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
