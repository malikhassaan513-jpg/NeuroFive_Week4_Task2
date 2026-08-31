const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config");
const { success } = require("../utils/response");

function issueToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

async function signup(req, res) {
  const { name, email, password, role } = req.body;
  try {
    const user = await User.create({ name, email, password, role });
    const token = issueToken(user);
    return success(res, { message: "Account created successfully.", user, token }, 201);
  } catch (err) {
    if (err.code === "EMAIL_ALREADY_EXISTS") {
      return res.status(409).json({
        success: false,
        data: null,
        error: { code: "EMAIL_ALREADY_EXISTS", message: "An account with this email already exists." },
      });
    }
    throw err;
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.verifyCredentials(email, password);
  if (!user) {
    return res.status(401).json({
      success: false,
      data: null,
      error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password." },
    });
  }
  const token = issueToken(user);
  return success(res, { message: "Login successful.", user: User.sanitize(user), token });
}

module.exports = { signup, login };