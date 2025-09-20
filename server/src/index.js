import "dotenv/config"
import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import path from "path"


import dotenv from "dotenv"
dotenv.config()
// Routes
import authRoutes from "./routes/authRoutes.js"
import trainerRoutes from "./routes/trainerRoutes.js"
import bookingRoutes from "./routes/bookingRoutes.js"
import reviewRoutes from "./routes/reviewRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"

const app = express()

// 🌐 กำหนด origin ของ frontend
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173"

// ✅ เปิด CORS สำหรับทุก API
app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
)

app.use(helmet())
app.use(morgan("dev"))
app.use(express.json({ limit: "5mb" }))

// ✅ Serve uploads พร้อม CORS
app.use(
  "/uploads",
  (req, res, next) => {
    res.header("Access-Control-Allow-Origin", CLIENT_ORIGIN)
    res.header("Access-Control-Allow-Methods", "GET,OPTIONS")
    res.header("Access-Control-Allow-Headers", "Content-Type")
    next()
  },
  express.static(path.join(process.cwd(), "public", "uploads"))
)

// ✅ Routes
app.get("/", (_req, res) => res.json({ ok: true }))
app.use("/auth", authRoutes)
app.use("/trainers", trainerRoutes)
app.use("/bookings", bookingRoutes)
app.use("/reviews", reviewRoutes)
app.use("/admin", adminRoutes)

// ✅ Start Server
const PORT = process.env.PORT || 5001
app.listen(PORT, () =>
  console.log(`🚀 API running on http://localhost:${PORT}`)
)
