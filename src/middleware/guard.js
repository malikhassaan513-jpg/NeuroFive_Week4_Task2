const { failure } = require("../utils/response");

/**
 * Restrict a route to users whose role is in the allowed list.
 * Must run AFTER the authenticate middleware so req.user is set.
 * Returns 403 (not 401) when the user is valid but not permitted.
 */
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        data: null,
        error: { code: "UNAUTHORIZED", message: "Authentication required." },
      });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        data: null,
        error: {
          code: "FORBIDDEN",
          message: `Forbidden. Requires role: ${allowedRoles.join(" or ")}. You are '${req.user.role}'.`,
        },
      });
    }
    return next();
  };
}

module.exports = requireRole;
