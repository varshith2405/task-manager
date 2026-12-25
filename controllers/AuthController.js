import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Wraps an async handler so any rejected promise reaches the error middleware.
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const httpError = (status, message) =>
  Object.assign(new Error(message), { status });

const signToken = (userId) => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not set in .env");
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

// Never send the password hash back to the client.
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

const sendAuth = (res, status, user) =>
  res
    .status(status)
    .json({ token: signToken(user._id), user: publicUser(user) });

// POST /api/auth/register
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body || {};
  // The schema validates each field; the password is hashed by the model's save hook.
  const user = await User.create({ name, email, password });
  sendAuth(res, 201, user);
});

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};

  // Require plain strings: an object like {"$ne": null} must never reach the database query.
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    throw httpError(400, "Email and password are required");
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select(
    "+password",
  );
  const passwordMatches = user ? await user.comparePassword(password) : false;

  // Same message for "no such user" and "wrong password" so attackers cannot probe for emails.
  if (!passwordMatches) throw httpError(401, "Invalid email or password");

  sendAuth(res, 200, user);
});

// GET /api/auth/me  (route is protected, so req.user is already set)
export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: publicUser(req.user) });
});
