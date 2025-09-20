// src/middlewares/auth.js
import jwt from "jsonwebtoken"

export function authCheck(req, res, next) {
  try {
    const auth = req.headers.authorization || ""
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.user = payload   // ✅ เก็บ user ลง req.user
    console.log("authCheck middleware ทำงาน:", req.user)
    next()
  } catch (e) {
    return res.status(401).json({ message: "Invalid token" })
  }
}

export function adminCheck(req, res, next) {
  if (req?.user?.role !== "admin") {
    return res.status(403).json({ message: "Forbidden: Admins only" })
  }
  next()
}
