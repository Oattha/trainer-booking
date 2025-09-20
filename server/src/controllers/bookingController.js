import prisma from "../lib/prisma.js"


export async function createBooking(req, res) {
const { trainerId, date, location } = req.body
const booking = await prisma.booking.create({
data: {
trainerId: Number(trainerId),
userId: req.user.id,
date: new Date(date),
location,
}
})
res.json(booking)
}


export async function listBookings(req, res) {
// Admin view: all; User view: own
const where = req.user.role === 'admin' ? {} : { userId: req.user.id }
const bookings = await prisma.booking.findMany({
where,
include: { user: true, trainer: true },
orderBy: { createdAt: 'desc' }
})
res.json(bookings)
}


export async function approveBooking(req, res) {
const id = Number(req.params.id)
const updated = await prisma.booking.update({ where: { id }, data: { status: 'approved' } })
res.json(updated)
}


export async function rejectBooking(req, res) {
const id = Number(req.params.id)
const updated = await prisma.booking.update({ where: { id }, data: { status: 'rejected' } })
res.json(updated)
}


export async function completeBooking(req, res) {
const id = Number(req.params.id)
const updated = await prisma.booking.update({ where: { id }, data: { status: 'completed' } })
res.json(updated)
}


export async function getMyBookings(req, res) {
  try {
    const bookings = await prisma.booking.findMany({
      where: { userId: req.user.id },
      include: { trainer: true },
      orderBy: { createdAt: "desc" },
    })
    res.json(bookings)
  } catch (err) {
    console.error("getMyBookings error:", err)
    res.status(500).json({ message: "Failed to fetch bookings" })
  }
}