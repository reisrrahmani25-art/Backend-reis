// backend/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const app = express();

// ── MIDDLEWARE ── DUHET TE JETE PARA ROUTE-VE!
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

// ── ROUTE-T ──
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/product"));

// ── ROUTE PER TESTIM ──
app.get("/api/test", (req, res) => {
  res.json({ mesazh: "API funksionon!" });
});

// ── STARTO ──
const PORT = process.env.PORT || 5001;
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Databaza u lidh!");
    app.listen(PORT, () => console.log(`Serveri aktiv: http://localhost:${PORT}`));
  })
  .catch((err) => console.error("Gabim databaze:", err));

// [V] Pas development + production
const allowedOrigins = [
  "http://localhost:3000",
  process.env.FRONTEND_URL, // domain-i i Vercel nga .env
];
app.use(
  cors({
    origin: (origin, callback) => {
      // Lejo kerkesa pa origin (Postman, server-to-server)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS: Ky origin nuk lejohet"));
      }
    },
    credentials: true, // Nese do te dergohen cookies
  }),
);
