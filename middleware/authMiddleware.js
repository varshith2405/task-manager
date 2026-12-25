import jwt from "jsonwebtoken";
import User from "../models/User.js";

const unauthorized = (message) => {
  const err = new Error(message);
  err.status = 401;
  return err;
};

// Protects a route: requires "Authorization: Bearer <token>" and sets req.user.
export const protect = async (req, res, next) => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not set in .env"); // a server mistake, so it becomes a 500
    }

    const [scheme, token] = (req.headers.authorization || "").split(" ");
    if (scheme?.toLowerCase() !== "bearer" || !token) {
      throw unauthorized("Not authorized: no token provided");
    }

    let payload;
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      throw unauthorized("Not authorized: invalid or expired token");
    }

    const user = await User.findById(payload.id);
    if (!user) throw unauthorized("Not authorized: user no longer exists");

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};
