import express from "express"
import { authCheck, adminCheck } from "../middlewares/auth.js"
import {
  getTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
} from "../controllers/trainerController.js"
import {
  getUsers,
  getBookings,
  approveBooking,
  rejectBooking,
  completeBooking,
  unapproveBooking
} from "../controllers/adminController.js"
import { upload } from "../controllers/adminController.js"

const router = express.Router()

/** Users */
router.get("/users", authCheck, adminCheck, getUsers)

/** Trainers */
router.get("/", getTrainers)
router.post("/", upload.single("image"), createTrainer)
router.put("/:id", upload.single("image"), updateTrainer)
router.delete("/:id", deleteTrainer)

/** Bookings moderation */
router.get("/bookings", authCheck, adminCheck, getBookings)
router.put("/bookings/:id/approve", authCheck, adminCheck, approveBooking)
router.put("/bookings/:id/reject", authCheck, adminCheck, rejectBooking)
router.put("/bookings/:id/complete", authCheck, adminCheck, completeBooking)

router.put("/bookings/:id/unapprove", authCheck, adminCheck, unapproveBooking)


export default router
