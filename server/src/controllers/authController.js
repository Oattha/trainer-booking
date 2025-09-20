import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import prisma from "../lib/prisma.js"

export async function register(req, res) {
  try {
    const { name, email, password, role } = req.body

    // กัน email ซ้ำ
    const exists = await prisma.user.findUnique({ where: { email } })
    if (exists) return res.status(409).json({ message: "Email already exists" })

    // hash password
    const hash = await bcrypt.hash(password, 10)

    // ✅ default role = "user" ถ้าไม่ได้ส่งมา
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hash,
        role: role || "user", // 👈 ตรงนี้สำคัญ
      },
    })

    res.json({ id: user.id })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: "Register failed" })
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return res.status(401).json({ message: "Invalid credentials" })

    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ message: "Invalid credentials" })

    // ✅ ฝัง role เข้า JWT
    const token = jwt.sign(
      { id: user.id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "7d" }
    )

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
        email: user.email,
      },
    })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: "Login failed" })
  }
}
