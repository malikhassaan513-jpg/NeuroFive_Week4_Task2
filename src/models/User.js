const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");
const store = require("./store");
const { ROLES } = require("../config");

const SALT_ROUNDS = 10;

class User {
  static async create({ name, email, password, role = ROLES.USER }) {
    const emailNorm = email.toLowerCase();
    if (this.findByEmail(emailNorm)) {
      const e = new Error("EMAIL_ALREADY_EXISTS");
      e.code = "EMAIL_ALREADY_EXISTS";
      throw e;
    }
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = {
      id: uuidv4(),
      name,
      email: emailNorm,
      role,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    const users = store.readUsers();
    users.push(user);
    store.writeUsers(users);
    return this.sanitize(user);
  }

  static findByEmail(email) {
    return store.readUsers().find((u) => u.email === email.toLowerCase()) || null;
  }

  static findById(id) {
    return store.readUsers().find((u) => u.id === id) || null;
  }

  static all() {
    return store.readUsers().map((u) => this.sanitize(u));
  }

  static async verifyCredentials(email, password) {
    const user = this.findByEmail(email);
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.passwordHash);
    return ok ? user : null;
  }

  static async remove(id) {
    const users = store.readUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return false;
    users.splice(idx, 1);
    store.writeUsers(users);
    return true;
  }

  static sanitize(user) {
    if (!user) return null;
    const { passwordHash, ...safe } = user;
    return safe;
  }
}

module.exports = User;
