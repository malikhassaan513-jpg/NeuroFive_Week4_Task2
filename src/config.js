require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 3000,
  JWT_SECRET: process.env.JWT_SECRET || "dev-secret-change-me-in-production",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1h",
  ROLES: {
    ADMIN: "admin",
    USER: "user",
  },
};
