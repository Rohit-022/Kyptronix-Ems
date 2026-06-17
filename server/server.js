const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const upload = require("./uploads/upload");
const { uploadToCloudinary } = require("./config/cloudinary");
const Employee = require("./models/employee");

const app = express();

app.use(cors());
app.use(express.json());

const MONGO = process.env.MONGO_URI;
mongoose
  .connect(MONGO)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Mongo connection error:", err.message));

// Create employee (with optional profile image)
app.post("/api/employees", upload.single("profileImage"), async (req, res) => {
  try {
    const { name, email, mobileNumber, department } = req.body;
    let profileImage = "";
    if (req.file) {
      profileImage = await uploadToCloudinary(req.file.buffer);
    }
    const emp = new Employee({ name, email, mobileNumber, department, profileImage });
    await emp.save();
    res.status(201).json(emp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// List employees
app.get("/api/employees", async (req, res) => {
  try {
    const list = await Employee.find().sort({ name: 1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single employee
app.get("/api/employees/:id", async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ error: "Not found" });
    res.json(emp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update employee
app.put(
  "/api/employees/:id",
  upload.single("profileImage"),
  async (req, res) => {
    try {
      const update = { ...req.body };
      if (req.file) {
        update.profileImage = await uploadToCloudinary(req.file.buffer);
      }
      const emp = await Employee.findByIdAndUpdate(req.params.id, update, { new: true });
      if (!emp) return res.status(404).json({ error: "Not found" });
      res.json(emp);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

// Delete employee
app.delete("/api/employees/:id", async (req, res) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});