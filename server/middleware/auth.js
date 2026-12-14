import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'

// Verify JWT token
export const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
      return res.status(401).json({ message: 'Access token required' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret')
    
    // Get user from database
    const user = await Admin.findById(decoded.id).select('-password')
    if (!user) {
      return res.status(401).json({ message: 'Invalid token - user not found' })
    }

    if (!user.isActive) {
      return res.status(401).json({ message: 'Account is deactivated' })
    }

    req.user = user
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(403).json({ message: 'Invalid token' })
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(403).json({ message: 'Token expired' })
    }
    return res.status(500).json({ message: 'Token verification failed' })
  }
}

// Check if user is admin
export const requireAdmin = (req, res, next) => {
  if (!req.user || !['admin', 'super_admin'].includes(req.user.role)) {
    return res.status(403).json({ message: 'Admin access required' })
  }
  next()
}

// Check if user is super admin
export const requireSuperAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'super_admin') {
    return res.status(403).json({ message: 'Super admin access required' })
  }
  next()
}

// Optional authentication (doesn't fail if no token)
export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret')
      const user = await Admin.findById(decoded.id).select('-password')
      if (user && user.isActive) {
        req.user = user
      }
    }
    next()
  } catch (error) {
    // Continue without authentication
    next()
  }
}