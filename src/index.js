const express = require("express");
const { PORT } = require("./config");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const { success } = require("./utils/response");
const { failure } = require("./utils/response");
const { AppError } = require("./utils/errors");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return success(res, {
    message: "NeuroFive Week 4 Task 2 - Roles & Permissions API",
    endpoints: [
      "POST /api/auth/signup             (new user; optional role=admin|user)",
      "POST /api/auth/login              (returns JWT)",
      "GET  /api/users/me                (any authenticated user)",
      "GET  /api/users                   (ADMIN only)",
      "GET  /api/users/:id               (ADMIN, or self)",
      "DELETE /api/users/:id             (ADMIN only)",
      "GET  /api/posts                   (any authenticated user)",
      "POST /api/posts                   (any authenticated user)",
      "DELETE /api/posts/:id             (author or ADMIN)",
    ],
    demo_admin: { email: "admin@example.com", password: "admin123" },
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

app.use((req, res) => {
  return failure(res, 404, "NOT_FOUND", `Route ${req.method} ${req.path} not found.`);
});

app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    return failure(res, err.status, err.code, err.message, err.details);
  }
  console.error("Unhandled error:", err);
  return failure(res, 500, "INTERNAL_ERROR", "Something went wrong on the server.");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
