const User = require("../models/User");
const { ROLES } = require("../config");

async function seed() {
  if (!User.findByEmail("admin@example.com")) {
    await User.create({
      name: "Admin",
      email: "admin@example.com",
      password: "admin123",
      role: ROLES.ADMIN,
    });
    console.log("Seeded admin user: admin@example.com / admin123 (role: admin)");
  } else {
    console.log("Admin user already exists.");
  }
}

seed();
