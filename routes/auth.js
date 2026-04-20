// backend/routes/auth.js
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const authMW = require("../middleware/authMiddleware");

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { emri, email, fjalekalimi } = req.body;

    if (!emri || !email || !fjalekalimi) {
      return res.status(400).json({
        mesazh: "Te gjitha fushat jane te detyrueshme",
      });
    }

    const ekziston = await User.findOne({ where: { email } });
    if (ekziston)
      return res.status(400).json({
        mesazh: "Email eshte i regjistruar",
      });

    const hash = await bcrypt.hash(fjalekalimi, 10);
    await User.create({ emri, email, fjalekalimi: hash });
    res.status(201).json({ mesazh: "Regjistrimi u krye!" });
  } catch (err) {
    res.status(500).json({ mesazh: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, fjalekalimi } = req.body;
    const perdoruesi = await User.findOne({ where: { email } });
    if (!perdoruesi)
      return res.status(401).json({
        mesazh: "Email ose fjalekalim i gabuar",
      });

    const sakte = await bcrypt.compare(fjalekalimi, perdoruesi.fjalekalimi);
    if (!sakte)
      return res.status(401).json({
        mesazh: "Email ose fjalekalim i gabuar",
      });

    const token = jwt.sign({ id: perdoruesi.id, email: perdoruesi.email, emri: perdoruesi.emri }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });
    res.json({ token, perdoruesi: { id: perdoruesi.id, emri: perdoruesi.emri } });
  } catch (err) {
    res.status(500).json({ mesazh: err.message });
  }
});

// GET /api/auth/me — route i mbrojtur
router.get("/me", authMW, async (req, res) => {
  const user = await User.findByPk(req.perdoruesi.id, {
    attributes: { exclude: ["fjalekalimi"] },
  });
  res.json(user);
});

module.exports = router;
