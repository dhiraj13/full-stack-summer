require("dotenv").config();
const express = require("express");
const app = express();
const PORT = 3000;

const mongoose = require("mongoose");

const mongoURI = process.env.MONGO_URI || "";

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

app.use(express.json());

const professionalsRoutes = require("./routes/professionalsRoutes");

app.use("/api/professionals", professionalsRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
