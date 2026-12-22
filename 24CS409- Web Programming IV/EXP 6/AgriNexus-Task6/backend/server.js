
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect authentication routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);
const productRoutes = require("./routes/products");
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("AgriNexus Backend Running Successfully!");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(process.env.PORT || 5001, () => {
      console.log("Server running on port 5001");
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });
