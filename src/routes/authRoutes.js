const express = require("express");
const validate = require("../middleware/validate");
const { signupSchema, loginSchema } = require("../models/schemas");
const auth = require("../controllers/authController");

const router = express.Router();

router.post("/signup", validate(signupSchema), auth.signup);
router.post("/login", validate(loginSchema), auth.login);

module.exports = router;
