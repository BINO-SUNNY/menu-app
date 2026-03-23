const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());


// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));


// ✅ Routes
app.use("/menus", require("./routes/menuRoutes"));
app.use("/menu-items", require("./routes/menuItemRoutes"));


// ✅ Test Route (optional but useful)
app.get("/", (req, res) => {
  res.send("API is running...");
});


// ✅ Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});