import express from 'express'
import { body, validationResult } from 'express-validator'
import Tool from '../models/Tool.js'
import { authenticateToken, requireAdmin } from '../middleware/auth.js'

const router = express.Router()

// GET /api/tools - Get all tools with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 12, 
      category, 
      featured, 
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query

    // Build filter object
    const filter = {}
    if (category) filter.category = category
    if (featured !== undefined) filter.featured = featured === 'true'
    if (search) {
      filter.$text = { $search: search }
    }

    // Build sort object
    const sort = {}
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1

    const tools = await Tool.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const total = await Tool.countDocuments(filter)

    res.json({
      tools,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    console.error('Error fetching tools:', error)
    res.status(500).json({ message: 'Error fetching tools', error: error.message })
  }
})

// GET /api/tools/featured - Get featured tools
router.get('/featured', async (req, res) => {
  try {
    const tools = await Tool.find({ featured: true })
      .sort({ rating: -1, reviewCount: -1 })
      .limit(6)

    res.json(tools)
  } catch (error) {
    console.error('Error fetching featured tools:', error)
    res.status(500).json({ message: 'Error fetching featured tools', error: error.message })
  }
})

// GET /api/tools/categories - Get all categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Tool.distinct('category')
    res.json(categories)
  } catch (error) {
    console.error('Error fetching categories:', error)
    res.status(500).json({ message: 'Error fetching categories', error: error.message })
  }
})

// GET /api/tools/:id - Get single tool
router.get('/:id', async (req, res) => {
  try {
    const tool = await Tool.findById(req.params.id)
    
    if (!tool) {
      return res.status(404).json({ message: 'Tool not found' })
    }

    res.json(tool)
  } catch (error) {
    console.error('Error fetching tool:', error)
    res.status(500).json({ message: 'Error fetching tool', error: error.message })
  }
})

// POST /api/tools - Create new tool (Admin only)
router.post('/', 
  authenticateToken,
  requireAdmin,
  [
    body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Name is required and must be less than 100 characters'),
    body('description').trim().isLength({ min: 1, max: 500 }).withMessage('Description is required and must be less than 500 characters'),
    body('price').isNumeric().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('category').isIn(['Hand Tools', 'Power Tools', 'Garden Equipment', 'Smart Tools', 'Heavy Equipment', 'Custom Solutions']).withMessage('Invalid category'),
    body('image').isURL().withMessage('Image must be a valid URL')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const tool = new Tool(req.body)
      await tool.save()

      res.status(201).json({ message: 'Tool created successfully', tool })
    } catch (error) {
      console.error('Error creating tool:', error)
      res.status(500).json({ message: 'Error creating tool', error: error.message })
    }
  }
)

// PUT /api/tools/:id - Update tool (Admin only)
router.put('/:id',
  authenticateToken,
  requireAdmin,
  [
    body('name').optional().trim().isLength({ min: 1, max: 100 }),
    body('description').optional().trim().isLength({ min: 1, max: 500 }),
    body('price').optional().isNumeric().isFloat({ min: 0 }),
    body('category').optional().isIn(['Hand Tools', 'Power Tools', 'Garden Equipment', 'Smart Tools', 'Heavy Equipment', 'Custom Solutions']),
    body('image').optional().isURL()
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const tool = await Tool.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      )

      if (!tool) {
        return res.status(404).json({ message: 'Tool not found' })
      }

      res.json({ message: 'Tool updated successfully', tool })
    } catch (error) {
      console.error('Error updating tool:', error)
      res.status(500).json({ message: 'Error updating tool', error: error.message })
    }
  }
)

// DELETE /api/tools/:id - Delete tool (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const tool = await Tool.findByIdAndDelete(req.params.id)

    if (!tool) {
      return res.status(404).json({ message: 'Tool not found' })
    }

    res.json({ message: 'Tool deleted successfully' })
  } catch (error) {
    console.error('Error deleting tool:', error)
    res.status(500).json({ message: 'Error deleting tool', error: error.message })
  }
})

export default router