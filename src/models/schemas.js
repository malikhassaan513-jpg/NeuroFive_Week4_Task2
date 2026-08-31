const Joi = require("joi");
const { ROLES } = require("../config");

const signupSchema = Joi.object({
  name: Joi.string().trim().min(1).max(80).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid(ROLES.ADMIN, ROLES.USER).optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required(),
});

const userIdSchema = Joi.object({
  id: Joi.string().uuid({ version: "uuidv4" }).required().messages({
    "string.uuid": "id must be a valid UUID.",
  }),
});

const postSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).required(),
  body: Joi.string().trim().min(1).max(5000).required(),
});

module.exports = { signupSchema, loginSchema, userIdSchema, postSchema };
