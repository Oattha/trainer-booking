import { Router } from 'express'
import { authCheck } from '../middlewares/auth.js'
import { createReview, getReviewsByTrainer } from '../controllers/reviewController.js'


const router = Router()
router.get('/:trainerId', getReviewsByTrainer)
router.post('/', authCheck, createReview)
export default router