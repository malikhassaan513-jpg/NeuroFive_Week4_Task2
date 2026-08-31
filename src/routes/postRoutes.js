const express = require("express");
const Joi = require("joi");
const validate = require("../middleware/validate");
const authenticate = require("../middleware/auth");
const { postSchema } = require("../models/schemas");
const postController = require("../controllers/postController");

const router = express.Router();

const postIdSchema = Joi.object({
  id: Joi.string().uuid({ version: "uuidv4" }).required().messages({
    "string.uuid": "id must be a valid UUID.",
  }),
});

router.get("/", authenticate, postController.listPosts);
router.post("/", authenticate, validate(postSchema), postController.createPost);
router.delete("/:id", authenticate, validate(postIdSchema, "params"), postController.deletePost);

module.exports = router;
