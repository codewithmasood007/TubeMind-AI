import jwt from "jsonwebtoken";
import asyncHandler from "./asyncHandler.js";

import {
  findUserById,
} from "../repositories/userRepository.js";

const authenticate = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.jwt;

  if (!token) {
    res.status(401);
    throw new Error("Not authorized, no token");
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    res.status(401);

    throw new Error(
      error.name === "TokenExpiredError"
        ? "Session expired, please login again"
        : "Not authorized, invalid token"
    );
  }

  const user = await findUserById(decoded.userId);

  if (!user) {
    res.status(401);
    throw new Error("User no longer exists");
  }

  req.user = user;

  next();
});

const authorizeAdmin = (req, res, next) => {
  if (req.user && req.user.is_admin) {
    return next();
  }

  res.status(403);
  throw new Error("Not authorized as admin");
};

export { authenticate, authorizeAdmin };