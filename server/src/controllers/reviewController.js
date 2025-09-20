import prisma from "../lib/prisma.js"


export async function createReview(req, res) {
const { trainerId, rating, comment } = req.body
const review = await prisma.review.create({
data: { trainerId: Number(trainerId), userId: req.user.id, rating: Number(rating), comment }
})
res.json(review)
}


export async function getReviewsByTrainer(req, res) {
const trainerId = Number(req.params.trainerId)
const reviews = await prisma.review.findMany({ where: { trainerId }, orderBy: { createdAt: 'desc' } })
res.json(reviews)
}