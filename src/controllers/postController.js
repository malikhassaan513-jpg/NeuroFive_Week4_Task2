const Post = require("../models/Post");
const { success } = require("../utils/response");
const { NotFoundError, ForbiddenError } = require("../utils/errors");
const { ROLES } = require("../config");

function listPosts(req, res) {
  const posts = Post.all();
  return success(res, { count: posts.length, posts });
}

function createPost(req, res) {
  const { title, body } = req.body;
  const post = Post.create({ title, body, authorId: req.user.id });
  return success(res, post, 201);
}

function deletePost(req, res) {
  const { id } = req.params;
  const post = Post.findById(id);
  if (!post) {
    throw new NotFoundError("POST_NOT_FOUND", `Post with id ${id} was not found.`);
  }

  const isAuthor = post.authorId === req.user.id;
  const isAdmin = req.user.role === ROLES.ADMIN;
  if (!isAuthor && !isAdmin) {
    throw new ForbiddenError(
      "Forbidden. Only the post author or an admin can delete this post."
    );
  }

  Post.remove(id);
  return success(res, { message: "Post deleted successfully.", id });
}

module.exports = { listPosts, createPost, deletePost };
