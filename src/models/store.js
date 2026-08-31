const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "..", "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");

function ensureArray(file) {
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, "[]");
  }
}

function readJson(file) {
  try {
    ensureArray(file);
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return [];
  }
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

module.exports = {
  USERS_FILE,
  POSTS_FILE,
  readUsers: () => readJson(USERS_FILE),
  writeUsers: (d) => writeJson(USERS_FILE, d),
  readPosts: () => readJson(POSTS_FILE),
  writePosts: (d) => writeJson(POSTS_FILE, d),
};
