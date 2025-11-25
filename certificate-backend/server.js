// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const crypto = require("crypto-js");

const app = express();
app.use(cors());
app.use(express.json());

// ----------------------
// MongoDB Connection
// ----------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// ----------------------
// Certificate Schema
// ----------------------
const certificateSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  course: String,
  year: String,
  revoked: { type: Boolean, default: false },
  issuedAt: String,
});

const Certificate = mongoose.model("Certificate", certificateSchema);

// ----------------------
// Routes
// ----------------------

app.get("/", (req, res) => {
  res.send("✅ Backend is running (MongoDB version)...");
});

// Issue certificate
app.post("/issue", async (req, res) => {
  try {
    const { name, course, year } = req.body;

    if (!name || !course || !year) {
      return res
        .status(400)
        .json({ error: "Name, course, and year are required" });
    }

    const certId = crypto
      .SHA256(`${name}-${course}-${year}-${Date.now()}`)
      .toString()
      .slice(0, 10);

    const newCert = new Certificate({
      id: certId,
      name,
      course,
      year,
      revoked: false,
      issuedAt: new Date().toISOString(),
    });

    await newCert.save();

    res.json({
      message: "Certificate issued successfully",
      certificate: newCert,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify certificate
app.post("/verify", async (req, res) => {
  try {
    const { id } = req.body;
    if (!id)
      return res.status(400).json({ error: "Certificate ID is required" });

    const cert = await Certificate.findOne({ id });

    if (!cert) {
      return res.json({ valid: false, message: "Certificate not found" });
    }

    if (cert.revoked) {
      return res.json({ valid: false, message: "Certificate has been revoked" });
    }

    res.json({
      valid: true,
      message: "Certificate is valid",
      certificate: cert,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Revoke certificate
app.post("/revoke", async (req, res) => {
  try {
    const { id } = req.body;
    if (!id)
      return res.status(400).json({ error: "Certificate ID is required" });

    const cert = await Certificate.findOne({ id });

    if (!cert) {
      return res.json({ success: false, message: "Certificate not found" });
    }

    cert.revoked = true;
    await cert.save();

    res.json({ success: true, message: "Certificate revoked", id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// List all certificates
app.get("/list", async (req, res) => {
  try {
    const certificates = await Certificate.find();

    res.json({
      total: certificates.length,
      certificates,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ----------------------
// Start Server
// ----------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
