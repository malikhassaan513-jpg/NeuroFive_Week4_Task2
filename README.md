# NeuroFive Week 4 Task 2 - Roles & Permissions API

A production-style API demonstrating role-based access control. Built with **Node.js**, **Express**, **JWT**, and **bcrypt**. Not every user can do everything — this shows how to restrict actions by role the way a real multi-user product does.

## Project Purpose

- Add a **role field** to the user model (`admin`, `user`)
- **Restrict certain endpoints/actions** to specific roles only (e.g. only admins can delete users)
- Build **middleware/guards** that check the user's role before allowing an action
- Return a proper **403 Forbidden** (not 401) when a valid user attempts something they're not allowed to do
- Prove restrictions with **test scenarios**

## Roles

| Role | Permissions |
|------|-------------|
| `admin` | Everything — manage all users, delete any post |
| `user` | Create/view own data, view own profile, manage own posts |

A seeded admin account exists for you to test with:

```
email:    admin@example.com
password: admin123
```

## Setup & Run Locally

```bash
git clone https://github.com/malikhassaan513-jpg/NeuroFive_Week4_Task2.git
cd NeuroFive_Week4_Task2
npm install
npm run seed     # creates the admin user
npm start
```

Server runs on `http://localhost:3000`. Configure `JWT_SECRET` via `.env` in production (see `.env.example`).

---

## Auth Flow

1. **Signup** — creates a user (role defaults to `user` unless you pass `role: "admin"`).
   ```bash
   curl -X POST http://localhost:3000/api/auth/signup \
     -H "Content-Type: application/json" \
     -d '{"name":"Alice","email":"alice@example.com","password":"secret123"}'
   ```
2. **Login** — returns a JWT containing the user's role.
   ```bash
   curl -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"alice@example.com","password":"secret123"}'
   ```
3. Use the token on protected routes: `Authorization: Bearer <token>`.

---

## Endpoints & Their Role Requirements

### Authentication (public)

| Method | Path | Role required |
|--------|------|---------------|
| POST | `/api/auth/signup` | — (public) |
| POST | `/api/auth/login` | — (public) |

### Users

| Method | Path | Role required |
|--------|------|---------------|
| GET | `/api/users/me` | Any authenticated user |
| GET | `/api/users` | **admin** |
| GET | `/api/users/:id` | **admin**, or the user themself |
| DELETE | `/api/users/:id` | **admin** |

### Posts (content resource)

| Method | Path | Role required |
|--------|------|---------------|
| GET | `/api/posts` | Any authenticated user |
| POST | `/api/posts` | Any authenticated user |
| DELETE | `/api/posts/:id` | The **author**, or an **admin** |

---

## How the Guards Work

### 1. `authenticate` middleware
Verifies the JWT and loads the user. If the token is missing/invalid/expired it returns **401 Unauthorized**.

### 2. `requireRole(...roles)` guard middleware
Runs **after** `authenticate`. If the user is valid but their role isn't in the allowed list, it returns **403 Forbidden** (not 401).

```js
// src/middleware/guard.js
function requireRole(...allowedRoles) {
  return (req, res, next) => {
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
```

### 3. Ownership checks
For posts, a regular user can only delete their **own** post. Deleting someone else's post (unless you're an admin) also returns **403**.

---

## Test Scenarios (all verified)

| # | Scenario | Expected |
|---|----------|----------|
| S1 | Regular user lists all users (admin-only) | **403** FORBIDDEN |
| S2 | Admin lists all users | **200** |
| S3 | No token tries to list users | **401** (not 403) |
| S4 | Regular user tries to delete the admin | **403** FORBIDDEN |
| S5 | Admin deletes a regular user | **200** |
| S6 | Regular user views their own `/me` | **200** |
| S7 | Regular user views another user's profile | **403** |
| S8 | Admin views any user's profile | **200** |
| S9 | Regular user creates a post | **201** |
| S10 | Regular user deletes the ADMIN's post | **403** (not author) |
| S11 | Author deletes their own post | **200** |
| S12 | Admin deletes another user's post | **200** |
| S13 | A deleted user's token is rejected | **401** |

### Example: 403 vs 401

```bash
# Regular user hitting an admin-only route -> 403 FORBIDDEN
curl http://localhost:3000/api/users -H "Authorization: Bearer <user_token>"
```
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "FORBIDDEN",
    "message": "Forbidden. Requires role: admin. You are 'user'."
  }
}
```

```bash
# No token at all -> 401 UNAUTHORIZED
curl http://localhost:3000/api/users
```
```json
{
  "success": false,
  "data": null,
  "error": { "code": "UNAUTHORIZED", "message": "Missing or invalid token." }
}
```

---

## File Structure

```
src/
├── index.js                  # server, routing, error handlers
├── config.js                 # roles, JWT config, port
├── controllers/
│   ├── authController.js     # signup, login
│   ├── userController.js     # me, list/get/delete users
│   └── postController.js     # create/list/delete posts (owner/admin)
├── middleware/
│   ├── auth.js               # JWT authentication (401)
│   ├── guard.js              # requireRole (403)
│   └── validate.js           # Joi validation
├── models/
│   ├── store.js              # JSON file I/O
│   ├── User.js               # role + bcrypt hashing
│   ├── Post.js               # content resource
│   └── schemas.js            # Joi schemas
├── seeders/seed.js           # creates admin user
└── utils/
    ├── response.js           # { success, data, error }
    └── errors.js             # AppError, ForbiddenError, NotFoundError
```

## Deployment

- Build: `npm install`
- Seed (once): `npm run seed`
- Start: `npm start`
- Set a strong `JWT_SECRET` in your host environment.

> Data is stored in JSON files (gitignored). Swap `src/models/store.js` for a real database in production.

## Video

A walkthrough showing an admin action succeeding while a regular user is blocked (403) on the same action is available on LinkedIn (tagging **Neurofive Solutions**).
