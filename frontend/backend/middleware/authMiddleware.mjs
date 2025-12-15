// import jwt from "jsonwebtoken";
// import User from "../models/User.mjs";

// // ─────────────────────────────────────
// // Protect Middleware (JWT Required)
// // ─────────────────────────────────────
// export const protect = async (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer")) {
//     return res.status(401).json({ message: "Not authorized, no token" });
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const user = await User.findById(decoded.id).select("-password");

//     if (!user) {
//       return res.status(401).json({ message: "User not found" });
//     }

//     req.user = user;
//     next();
//   } catch (error) {
//     const msg =
//       error.name === "TokenExpiredError"
//         ? "Token expired"
//         : "Not authorized, token failed";
//     return res.status(401).json({ message: msg });
//   }
// };

// // ─────────────────────────────────────
// // Admin Only Middleware
// // ─────────────────────────────────────
// export const adminOnly = (req, res, next) => {
//   if (req.user?.role === "organizer") return next();
//   return res.status(403).json({ message: "Admin access only" });
// };







import jwt from "jsonwebtoken";
import User from "../models/User.mjs";

// ─────────────────────────────────────
// Protect Middleware (JWT Required)
// ─────────────────────────────────────
export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Decode JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find User
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // Attach only essential info
    req.user = {
      id: user._id,
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    const msg =
      error.name === "TokenExpiredError"
        ? "Token expired"
        : "Not authorized, token failed";
    return res.status(401).json({ message: msg });
  }
};

// ─────────────────────────────────────
// Admin Only Middleware
// ─────────────────────────────────────
export const adminOnly = (req, res, next) => {
  if (req.user?.role === "organizer") return next();
  return res.status(403).json({ message: "Admin access only" });
};
