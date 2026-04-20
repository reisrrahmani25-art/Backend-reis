// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

function verifikoToken(req, res, next) {
  // Mbështet: Authorization: Bearer <token> DHE x-auth-token: <token>
  const authHeader = req.headers["authorization"];
  const bearerToken =
    authHeader && authHeader.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : null;
  const token = bearerToken || req.headers["x-auth-token"];

  if (!token) {
    return res.status(401).json({
      mesazh: "Qasja u mohua — token mungon",
    });
  }

  try {
    const iDekoduar = jwt.verify(token, process.env.JWT_SECRET);
    req.perdoruesi = iDekoduar;
    next();
  } catch (err) {
    return res.status(403).json({
      mesazh: "Token i pavlefshme ose i skaduar",
    });
  }
}

module.exports = verifikoToken;
