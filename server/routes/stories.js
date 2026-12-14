import express from 'express'
import { body, validationResult } from 'express-validator'
import Story from '../models/Story.js'
import { authenticateToken, requireAdmin } from '../middleware/auth.js'

const router = express.Router()

// GET /api/stories - Get all published stories
router.get('/', async (req, res) => {
  try {
    const stories = await Story.find({ published: true })
      .sort({ chapterOrder: 1 })
      .select('-__v')

    res.json(stories)
  } catch (error) {
    console.error('Error fetching stories:', error)
    res.status(500).json({ message: 'Error fetching stories', error: error.message })
  }
})

// GET /api/stories/:id - Get single story
router.get('/:id', async (req, res) => {
  try {
    const story = await Story.findById(req.params.id)
    
    if (!story) {
      return res.status(404).json({ message: 'Story not found' })
    }

    // Only return published stories for non-admin requests
    if (!story.published) {
      return res.status(404).json({ message: 'Story not found' })
    }

    res.json(story)
  } catch (error) {
    console.error('Error fetching story:', error)
    res.status(500).json({ message: 'Error fetching story', error: error.message })
  }
})

// POST /api/stories - Create new story (Admin only)
router.post('/',
  authenticateToken,
  requireAdmin,
  [
    body('title').trim().isLength({ min: 1, max: 100 }).withMessage('Title is required and must be less than 100 characters'),
    body('year').trim().isLength({ min: 1 }).withMessage('Year is required'),
    body('content').trim().isLength({ min: 1, max: 1000 }).withMessage('Content is required and must be less than 1000 characters'),
    body('image').isURL().withMessage('Image must be a valid URL'),
    body('chapterOrder').isInt({ min: 1 }).withMessage('Chapter order must be a positive integer'),
    body('details').optional().isArray().withMessage('Details must be an array')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      // Check if chapter order already exists
      const existingStory = await Story.findOne({ chapterOrder: req.body.chapterOrder })
      if (existingStory) {
        return res.status(400).json({ message: 'A story with this chapter order already exists' })
      }

      const story = new Story(req.body)
      await story.save()

      res.status(201).json({ message: 'Story created successfully', story })
    } catch (error) {
      console.error('Error creating story:', error)
      res.status(500).json({ message: 'Error creating story', error: error.message })
    }
  }
)

// PUT /api/stories/:id - Update story (Admin only)
router.put('/:id',
  authenticateToken,
  requireAdmin,
  [
    body('title').optional().trim().isLength({ min: 1, max: 100 }),
    body('year').optional().trim().isLength({ min: 1 }),
    body('content').optional().trim().isLength({ min: 1, max: 1000 }),
    body('image').optional().isURL(),
    body('chapterOrder').optional().isInt({ min: 1 }),
    body('details').optional().isArray()
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      // If updating chapter order, check for conflicts
      if (req.body.chapterOrder) {
        const existingStory = await Story.findOne({ 
          chapterOrder: req.body.chapterOrder,
          _id: { $ne: req.params.id }
        })
        if (existingStory) {
          return res.status(400).json({ message: 'A story with this chapter order already exists' })
        }
      }

      const story = await Story.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      )

      if (!story) {
        return res.status(404).json({ message: 'Story not found' })
      }

      res.json({ message: 'Story updated successfully', story })
    } catch (error) {
      console.error('Error updating story:', error)
      res.status(500).json({ message: 'Error updating story', error: error.message })
    }
  }
)

// DELETE /api/stories/:id - Delete story (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const story = await Story.findByIdAndDelete(req.params.id)

    if (!story) {
      return res.status(404).json({ message: 'Story not found' })
    }

    res.json({ message: 'Story deleted successfully' })
  } catch (error) {
    console.error('Error deleting story:', error)
    res.status(500).json({ message: 'Error deleting story', error: error.message })
  }
})

// GET /api/stories/admin/all - Get all stories including unpublished (Admin only)
router.get('/admin/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const stories = await Story.find()
      .sort({ chapterOrder: 1 })
      .select('-__v')

    res.json(stories)
  } catch (error) {
    console.error('Error fetching all stories:', error)
    res.status(500).json({ message: 'Error fetching stories', error: error.message })
  }
})

export default router