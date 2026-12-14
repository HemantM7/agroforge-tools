import express from 'express'
import { body, validationResult } from 'express-validator'
import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'
import Tool from '../models/Tool.js'
import Story from '../models/Story.js'
import Testimonial from '../models/Testimonial.js'
import Inquiry from '../models/Inquiry.js'
import { authenticateToken, requireAdmin } from '../middleware/auth.js'

const router = express.Router()

// POST /api/admin/login - Admin login
router.post('/login',
  [
    body('username').trim().isLength({ min: 1 }).withMessage('Username is required'),
    body('password').isLength({ min: 1 }).withMessage('Password is required')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { username, password } = req.body

      // Find admin by username or email
      const admin = await Admin.findOne({
        $or: [{ username }, { email: username }]
      })

      if (!admin) {
        return res.status(401).json({ message: 'Invalid credentials' })
      }

      // Check if account is locked
      if (admin.isLocked) {
        return res.status(423).json({ 
          message: 'Account is temporarily locked due to too many failed login attempts. Please try again later.' 
        })
      }

      // Check if account is active
      if (!admin.isActive) {
        return res.status(401).json({ message: 'Account is deactivated' })
      }

      // Verify password
      const isMatch = await admin.comparePassword(password)
      if (!isMatch) {
        await admin.incLoginAttempts()
        return res.status(401).json({ message: 'Invalid credentials' })
      }

      // Reset login attempts on successful login
      await admin.resetLoginAttempts()

      // Generate token
      const token = jwt.sign(
        { id: admin._id, role: admin.role },
        process.env.JWT_SECRET || 'fallback-secret',
        { expiresIn: '7d' }
      )

      res.json({
        message: 'Login successful',
        token,
        admin: {
          id: admin._id,
          username: admin.username,
          email: admin.email,
          role: admin.role
        }
      })

    } catch (error) {
      console.error('Login error:', error)
      res.status(500).json({ message: 'Login failed', error: error.message })
    }
  }
)

// GET /api/admin/profile - Get admin profile
router.get('/profile', authenticateToken, requireAdmin, async (req, res) => {
  try {
    res.json({
      admin: {
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role,
        lastLogin: req.user.lastLogin,
        createdAt: req.user.createdAt
      }
    })
  } catch (error) {
    console.error('Profile fetch error:', error)
    res.status(500).json({ message: 'Error fetching profile', error: error.message })
  }
})

// PUT /api/admin/profile - Update admin profile
router.put('/profile',
  authenticateToken,
  requireAdmin,
  [
    body('username').optional().trim().isLength({ min: 3, max: 30 }),
    body('email').optional().isEmail().normalizeEmail(),
    body('currentPassword').optional().isLength({ min: 1 }),
    body('newPassword').optional().isLength({ min: 6 })
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { username, email, currentPassword, newPassword } = req.body
      const admin = await Admin.findById(req.user._id)

      // If changing password, verify current password
      if (newPassword) {
        if (!currentPassword) {
          return res.status(400).json({ message: 'Current password is required to set new password' })
        }

        const isMatch = await admin.comparePassword(currentPassword)
        if (!isMatch) {
          return res.status(401).json({ message: 'Current password is incorrect' })
        }

        admin.password = newPassword
      }

      // Update other fields
      if (username) admin.username = username
      if (email) admin.email = email

      await admin.save()

      res.json({
        message: 'Profile updated successfully',
        admin: {
          id: admin._id,
          username: admin.username,
          email: admin.email,
          role: admin.role
        }
      })

    } catch (error) {
      console.error('Profile update error:', error)
      res.status(500).json({ message: 'Error updating profile', error: error.message })
    }
  }
)

// POST /api/admin/create - Create new admin (Super admin only)
router.post('/create',
  authenticateToken,
  requireAdmin,
  [
    body('username').trim().isLength({ min: 3, max: 30 }).withMessage('Username must be 3-30 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role').optional().isIn(['admin', 'super_admin']).withMessage('Invalid role')
  ],
  async (req, res) => {
    try {
      // Check if current admin is super admin
      if (req.user.role !== 'super_admin') {
        return res.status(403).json({ message: 'Only super admins can create new admin accounts' })
      }

      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { username, email, password, role = 'admin' } = req.body

      // Check if username or email already exists
      const existingAdmin = await Admin.findOne({
        $or: [{ username }, { email }]
      })

      if (existingAdmin) {
        return res.status(400).json({ message: 'Username or email already exists' })
      }

      const newAdmin = new Admin({
        username,
        email,
        password,
        role
      })

      await newAdmin.save()

      res.status(201).json({
        message: 'Admin created successfully',
        admin: {
          id: newAdmin._id,
          username: newAdmin.username,
          email: newAdmin.email,
          role: newAdmin.role
        }
      })

    } catch (error) {
      console.error('Admin creation error:', error)
      res.status(500).json({ message: 'Error creating admin', error: error.message })
    }
  }
)

export default router

// GET /api/admin/dashboard - Get dashboard statistics
router.get('/dashboard', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [toolsCount, storiesCount, testimonialsCount, inquiriesCount] = await Promise.all([
      Tool.countDocuments(),
      Story.countDocuments(),
      Testimonial.countDocuments(),
      Inquiry.countDocuments()
    ])

    const recentInquiries = await Inquiry.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email subject inquiryType createdAt')

    const pendingTestimonials = await Testimonial.countDocuments({ approved: false })

    res.json({
      stats: {
        tools: toolsCount,
        stories: storiesCount,
        testimonials: testimonialsCount,
        inquiries: inquiriesCount,
        pendingTestimonials
      },
      recentInquiries
    })
  } catch (error) {
    console.error('Dashboard error:', error)
    res.status(500).json({ message: 'Error fetching dashboard data', error: error.message })
  }
})

// GET /api/admin/tools - Get all tools for admin
router.get('/tools', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, category, search } = req.query
    
    const filter = {}
    if (category) filter.category = category
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }

    const tools = await Tool.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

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

// GET /api/admin/stories - Get all stories for admin
router.get('/stories', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const stories = await Story.find().sort({ chapterOrder: 1 })
    res.json({ stories })
  } catch (error) {
    console.error('Error fetching stories:', error)
    res.status(500).json({ message: 'Error fetching stories', error: error.message })
  }
})

// GET /api/admin/testimonials - Get all testimonials for admin
router.get('/testimonials', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, approved } = req.query
    
    const filter = {}
    if (approved !== undefined) filter.approved = approved === 'true'

    const testimonials = await Testimonial.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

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

// PUT /api/admin/testimonials/:id/approve - Approve/reject testimonial
router.put('/testimonials/:id/approve', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { approved } = req.body
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { approved },
      { new: true }
    )

    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' })
    }

    res.json({
      message: `Testimonial ${approved ? 'approved' : 'rejected'} successfully`,
      testimonial
    })
  } catch (error) {
    console.error('Error updating testimonial:', error)
    res.status(500).json({ message: 'Error updating testimonial', error: error.message })
  }
})

// GET /api/admin/inquiries - Get all inquiries for admin
router.get('/inquiries', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, status, priority, inquiryType } = req.query
    
    const filter = {}
    if (status) filter.status = status
    if (priority) filter.priority = priority
    if (inquiryType) filter.inquiryType = inquiryType

    const inquiries = await Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Inquiry.countDocuments(filter)

    res.json({
      inquiries,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    console.error('Error fetching inquiries:', error)
    res.status(500).json({ message: 'Error fetching inquiries', error: error.message })
  }
})

// PUT /api/admin/inquiries/:id - Update inquiry status
router.put('/inquiries/:id', 
  authenticateToken, 
  requireAdmin,
  [
    body('status').optional().isIn(['New', 'In Progress', 'Resolved', 'Closed']),
    body('priority').optional().isIn(['Low', 'Medium', 'High', 'Urgent']),
    body('notes').optional().isLength({ max: 500 })
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { status, priority, notes } = req.body
      const updateData = {}
      
      if (status) updateData.status = status
      if (priority) updateData.priority = priority
      if (notes !== undefined) updateData.notes = notes
      
      if (status === 'Resolved' && !updateData.responseDate) {
        updateData.responseDate = new Date()
        updateData.responded = true
      }

      const inquiry = await Inquiry.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      )

      if (!inquiry) {
        return res.status(404).json({ message: 'Inquiry not found' })
      }

      res.json({
        message: 'Inquiry updated successfully',
        inquiry
      })
    } catch (error) {
      console.error('Error updating inquiry:', error)
      res.status(500).json({ message: 'Error updating inquiry', error: error.message })
    }
  }
)