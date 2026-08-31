class AppError extends Error {
  constructor(status, code, message, details = null) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

class NotFoundError extends AppError {
  constructor(code = "NOT_FOUND", message = "Resource not found.") {
    super(404, code, message);
  }
}

class ForbiddenError extends AppError {
  constructor(message = "You do not have permission to perform this action.") {
    super(403, "FORBIDDEN", message);
  }
}

module.exports = { AppError, NotFoundError, ForbiddenError };
