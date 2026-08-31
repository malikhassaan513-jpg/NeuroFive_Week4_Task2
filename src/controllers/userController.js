const User = require("../models/User");
const { success } = require("../utils/response");
const { NotFoundError, ForbiddenError } = require("../utils/errors");
const { ROLES } = require("../config");

function me(req, res) {
  return success(res, { user: User.sanitize(req.user) });
}

function listUsers(req, res) {
  return success(res, { count: User.all().length, users: User.all() });
}

function getUser(req, res) {
  const { id } = req.params;

  const isSelf = req.user.id === id;
  const isAdmin = req.user.role === ROLES.ADMIN;
  if (!isAdmin && !isSelf) {
    throw new ForbiddenError("Forbidden. Only admins can view other users.");
  }

  const user = User.findById(id);
  if (!user) {
    throw new NotFoundError("USER_NOT_FOUND", `User with id ${id} was not found.`);
  }
  return success(res, { user: User.sanitize(user) });
}

function deleteUser(req, res) {
  const { id } = req.params;
  const removed = User.remove(id);
  if (!removed) {
    throw new NotFoundError("USER_NOT_FOUND", `User with id ${id} was not found.`);
  }
  return success(res, { message: "User deleted successfully.", id });
}

module.exports = { me, listUsers, getUser, deleteUser };
