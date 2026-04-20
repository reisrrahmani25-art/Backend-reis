// backend/routes/products.js
const express = require("express");
const router = express.Router();
const Product = require("../models/product");
const authMW = require("../middleware/authMiddleware");

// GET / — merr te gjitha (publike)
router.get("/", async (req, res) => {
  try {
    const produktet = await Product.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(produktet);
  } catch (err) {
    res.status(500).json({ mesazh: err.message });
  }
});

// POST / — shto produkt (i mbrojtur)
router.post("/", authMW, async (req, res) => {
  try {
    const { emri, pershkrimi, cmimi, kategoria } = req.body;
    if (!emri || !cmimi) return res.status(400).json({ mesazh: "Emri dhe cmimi kerkojne" });
    const p = await Product.create({ emri, pershkrimi, cmimi, kategoria });
    res.status(201).json(p);
  } catch (err) {
    res.status(500).json({ mesazh: err.message });
  }
});

// PUT /:id — ndrysho (i mbrojtur)
router.put("/:id", authMW, async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ mesazh: "Nuk u gjet" });
  await p.update(req.body);
  res.json(p);
});

// DELETE /:id — fshi (i mbrojtur)
router.delete("/:id", authMW, async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ mesazh: "Nuk u gjet" });
  await p.destroy();
  res.json({ mesazh: "U fshi me sukses" });
});

module.exports = router;
