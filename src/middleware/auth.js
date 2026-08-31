const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET } = require("../config");
const { failure } = require("../utils/response");

function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      data: null,
      error: { code: "UNAUTHORIZED", message: "Missing or invalid token." },
    });
  }

  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        data: null,
        error: { code: "UNAUTHORIZED", message: "User no longer exists." },
      });
    }
    req.user = user;
    return next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        data: null,
        error: { code: "TOKEN_EXPIRED", message: "Your token has expired. Please log in again." },
      });
    }
    return res.status(401).json({
      success: false,
      data: null,
      error: { code: "INVALID_TOKEN", message: "Invalid token. Please log in again." },
    });
  }
}

module.exports = authenticate;
