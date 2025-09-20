// ❌ แบบเก่า (CommonJS)
// module.exports = { authCheck, isAdmin }

// ✅ แบบใหม่ (ESM)
export function authCheck(req, res, next) {
  // logic ตรวจสอบ token/user
  console.log("authCheck middleware ทำงาน")
  next()
}

export function isAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Forbidden: Admins only" })
  }
  next()
}
