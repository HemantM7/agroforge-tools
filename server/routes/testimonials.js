import express from 'express'
import { body, validationResult } from 'express-validator'
import Testimonial from '../models/Testimonial.js'
import { authenticateToken, requireAdmin } from '../middleware/auth.js'

const router = express.Router()

// GET /api/testimonials - Get approved testimonials
router.get('/', async (req, res) => {
  try {
    const { featured, limit = 10, page = 1 } = req.query

    const filter = { approved: true }
    if (featured !== undefined) {
      filter.featured = featured === 'true'
    }

    const testimonials = await Testimonial.find(filter)
      .populate('toolsUsed', 'name category')
      .sort({ featured: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const total = await Testimonial.countDocuments(filter)

    res.json({
      testimonials,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    res.status(500).json({ message: 'Error fetching testimonials', error: error.message })
  }
})

// GET /api/testimonials/featured - Get featured testimonials
router.get('/featured', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ 
      featured: true, 
      approved: true 
    })
      .populate('toolsUsed', 'name category')
      .sort({ createdAt: -1 })
      .limit(6)

    res.json(testimonials)
  } catch (error) {
    console.error('Error fetching featured testimonials:', error)
    res.status(500).json({ message: 'Error fetching featured testimonials', error: error.message })
  }
})

// POST /api/testimonials - Submit new testimonial
router.post('/',
  [
    body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Name is required and must be less than 100 characters'),
    body('location').trim().isLength({ min: 1, max: 100 }).withMessage('Location is required and must be less than 100 characters'),
    body('message').trim().isLength({ min: 1, max: 500 }).withMessage('Message is required and must be less than 500 characters'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('farmType').optional().isIn(['Crop Farming', 'Livestock', 'Dairy', 'Organic', 'Mixed Farming', 'Other']),
    body('avatar').optional().isURL().withMessage('Avatar must be a valid URL'),
    body('videoLink').optional().isURL().withMessage('Video link must be a valid URL')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const testimonial = new Testimonial({
        ...req.body,
        approved: false // Requires admin approval
      })

      await testimonial.save()

      res.status(201).json({ 
        message: 'Thank you for your testimonial! It will be reviewed and published soon.',
        testimonialId: testimonial._id
      })
    } catch (error) {
      console.error('Error creating testimonial:', error)
      res.status(500).json({ message: 'Error submitting testimonial', error: error.message })
    }
  }
)

// GET /api/testimonials/admin/all - Get all testimonials (Admin only)
router.get('/admin/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      approved, 
      featured,
      farmType 
    } = req.query

    const filter = {}
    if (approved !== undefined) filter.approved = approved === 'true'
    if (featured !== undefined) filter.featured = featured === 'true'
    if (farmType) filter.farmType = farmType

    const testimonials = await Testimonial.find(filter)
      .populate('toolsUsed', 'name category')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const total = await Testimonial.countDocuments(filter)

    res.json({
      testimonials,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    console.error('Error fetching all testimonials:', error)
    res.status(500).json({ message: 'Error fetching testimonials', error: error.message })
  }
})

// PUT /api/testimonials/:id/approve - Approve testimonial (Admin only)
router.put('/:id/approve', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    )

    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' })
    }

    res.json({ message: 'Testimonial approved successfully', testimonial })
  } catch (error) {
    console.error('Error approving testimonial:', error)
    res.status(500).json({ message: 'Error approving testimonial', error: error.message })
  }
})

// PUT /api/testimonials/:id/feature - Toggle featured status (Admin only)
router.put('/:id/feature', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id)
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' })
    }

    testimonial.featured = !testimonial.featured
    await testimonial.save()

    res.json({ 
      message: `Testimonial ${testimonial.featured ? 'featured' : 'unfeatured'} successfully`, 
      testimonial 
    })
  } catch (error) {
    console.error('Error updating testimonial feature status:', error)
    res.status(500).json({ message: 'Error updating testimonial', error: error.message })
  }
})

// DELETE /api/testimonials/:id - Delete testimonial (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id)

    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' })
    }

    res.json({ message: 'Testimonial deleted successfully' })
  } catch (error) {
    console.error('Error deleting testimonial:', error)
    res.status(500).json({ message: 'Error deleting testimonial', error: error.message })
  }
})

export default router