const express = require("express");
const validate = require("../middleware/validate");
const authenticate = require("../middleware/auth");
const requireRole = require("../middleware/guard");
const { userIdSchema } = require("../models/schemas");
const userController = require("../controllers/userController");
const { ROLES } = require("../config");

const router = express.Router();

// Any authenticated user can view their own profile
router.get("/me", authenticate, userController.me);

// List all users - ADMIN ONLY
router.get("/", authenticate, requireRole(ROLES.ADMIN), userController.listUsers);

// View a specific user - ADMIN (or self)
router.get("/:id", authenticate, validate(userIdSchema, "params"), userController.getUser);

// Delete a user - ADMIN ONLY
router.delete("/:id", authenticate, requireRole(ROLES.ADMIN), validate(userIdSchema, "params"), userController.deleteUser);

module.exports = router;
