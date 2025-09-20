import { Router } from "express"
import { authCheck, adminCheck } from "../middlewares/auth.js"
import {
  createBooking,
  listBookings,
  approveBooking,
  rejectBooking,
  completeBooking,
    getMyBookings,
} from "../controllers/bookingController.js"

const router = Router()

// ผู้ใช้ทั่วไปจองได้
router.get("/", authCheck, listBookings)
router.post("/", authCheck, createBooking)

// เฉพาะแอดมินเท่านั้น
router.put("/:id/approve", authCheck, adminCheck, approveBooking)
router.put("/:id/reject", authCheck, adminCheck, rejectBooking)
router.put("/:id/complete", authCheck, adminCheck, completeBooking)
router.get("/me", authCheck, getMyBookings)

export default router
