import prisma from "../lib/prisma.js"
import cloudinary from "../lib/cloudinary.js"
import multer from "multer"

const storage = multer.memoryStorage()
export const upload = multer({ storage })

/** ---------------- USERS ---------------- */
export async function getUsers(_req, res) {
  try {
    const users = await prisma.user.findMany({
      orderBy: { id: "asc" },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    })
    res.json(users)
  } catch (err) {
    console.error("getUsers error:", err)
    res.status(500).json({ message: "Failed to fetch users" })
  }
}

/** ---------------- TRAINERS ---------------- */
export async function createTrainer(req, res) {
  try {
    const { name, specialty, bio } = req.body
    if (!name || !specialty || !bio) {
      return res.status(400).json({ message: "name, specialty, bio are required" })
    }

    let imageUrl = null
    if (req.file) {
      // ✅ อัปโหลดไปที่ Cloudinary
      const uploadResult = await cloudinary.uploader.upload_stream(
        { folder: "trainers" },
        (error, result) => {
          if (error) throw error
          return result
        }
      )
    }

    // แต่การใช้ upload_stream ตรง ๆ จะต้อง wrap ด้วย Promise
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "trainers" },
          (error, result) => {
            if (error) reject(error)
            else resolve(result)
          }
        )
        stream.end(req.file.buffer)
      })
      imageUrl = uploadResult.secure_url
    }

    const trainer = await prisma.trainer.create({
      data: { name, specialty, bio, imageUrl },
    })

    res.json(trainer)
  } catch (err) {
    console.error("createTrainer error:", err)
    res.status(500).json({ message: "Failed to create trainer" })
  }
}

export async function updateTrainer(req, res) {
  try {
    const id = Number(req.params.id)
    const { name, specialty, bio } = req.body

    let imageUrl
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "trainers" },
          (error, result) => {
            if (error) reject(error)
            else resolve(result)
          }
        )
        stream.end(req.file.buffer)
      })
      imageUrl = uploadResult.secure_url
    }

    const trainer = await prisma.trainer.update({
      where: { id },
      data: {
        name: name || undefined,
        specialty: specialty || undefined,
        bio: bio || undefined,
        imageUrl: imageUrl || undefined, // ✅ อัปโหลดใหม่แล้วเก็บ URL
      },
    })

    res.json(trainer)
  } catch (err) {
    console.error("updateTrainer error:", err)
    res.status(500).json({ message: "Failed to update trainer" })
  }
}

export async function deleteTrainer(req, res) {
  try {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" })

    await prisma.trainer.delete({ where: { id } })
    res.json({ message: "Trainer deleted" })
  } catch (err) {
    console.error("deleteTrainer error:", err)
    res.status(500).json({ message: "Failed to delete trainer" })
  }
}

export async function getTrainers(_req, res) {
  try {
    const trainers = await prisma.trainer.findMany({
      orderBy: { id: "asc" },
    })

    res.json(trainers) // ✅ ตอนนี้ imageUrl เป็น Cloudinary URL อยู่แล้ว
  } catch (err) {
    console.error("getTrainers error:", err)
    res.status(500).json({ message: "Failed to fetch trainers" })
  }
}

/** ---------------- BOOKINGS ---------------- */
export async function getBookings(_req, res) {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { id: "desc" },
      include: {
        user: { select: { id: true, name: true, email: true } },
        trainer: { select: { id: true, name: true } },
      },
    })
    res.json(bookings)
  } catch (err) {
    console.error("getBookings error:", err)
    res.status(500).json({ message: "Failed to fetch bookings" })
  }
}

export async function approveBooking(req, res) {
  try {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" })

    const booking = await prisma.booking.update({
      where: { id },
      data: { status: "approved" },
      include: { user: true, trainer: true },
    })
    res.json(booking)
  } catch (err) {
    console.error("approveBooking error:", err)
    res.status(500).json({ message: "Failed to approve booking" })
  }
}

export async function rejectBooking(req, res) {
  try {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" })

    const booking = await prisma.booking.update({
      where: { id },
      data: { status: "rejected" },
      include: { user: true, trainer: true },
    })
    res.json(booking)
  } catch (err) {
    console.error("rejectBooking error:", err)
    res.status(500).json({ message: "Failed to reject booking" })
  }
}

export async function completeBooking(req, res) {
  try {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" })

    const booking = await prisma.booking.update({
      where: { id },
      data: { status: "completed" },
      include: { user: true, trainer: true },
    })
    res.json(booking)
  } catch (err) {
    console.error("completeBooking error:", err)
    res.status(500).json({ message: "Failed to complete booking" })
  }
}


export async function getTrainerById(req, res) {
  try {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "Invalid id" })
    }

    const trainer = await prisma.trainer.findUnique({ where: { id } })
    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found" })
    }

    res.json(trainer)
  } catch (err) {
    console.error("getTrainerById error:", err)
    res.status(500).json({ message: "Failed to fetch trainer" })
  }
}