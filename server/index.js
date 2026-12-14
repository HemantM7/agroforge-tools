import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose'

// Import utilities
import { getSystemHealth, getDatabaseStats, getApiStats } from './utils/healthCheck.js'
import { generateSitemap, generateRobotsTxt } from './utils/sitemap.js'

// Import routes
import toolsRoutes from './routes/tools.js'
import storiesRoutes from './routes/stories.js'
import testimonialsRoutes from './routes/testimonials.js'
import contactRoutes from './routes/contact.js'
import adminRoutes from './routes/admin.js'
import newsletterRoutes from './routes/newsletter.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Security middleware
app.use(helmet())
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:3000')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean)

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ''))) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true
}))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})
app.use(limiter)

// Body parsing middleware
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/farmer-tools')
.then(() => console.log('✅ Connected to MongoDB'))
.catch((error) => {
  console.error('❌ MongoDB connection error:', error.message)
  console.log('⚠️  Server running without database connection')
  console.log('💡 Frontend will work with fallback data')
  console.log('💡 Fix database connection to enable full functionality')
})

// Routes
app.use('/api/tools', toolsRoutes)
app.use('/api/stories', storiesRoutes)
app.use('/api/testimonials', testimonialsRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/newsletter', newsletterRoutes)

// Health check endpoints
app.get('/api/health', async (req, res) => {
  try {
    const health = await getSystemHealth()
    const statusCode = health.status === 'healthy' ? 200 : health.status === 'warning' ? 200 : 503
    res.status(statusCode).json(health)
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: 'Health check failed',
      error: error.message,
      timestamp: new Date().toISOString()
    })
  }
})

app.get('/api/health/detailed', async (req, res) => {
  try {
    const [systemHealth, dbStats, apiStats] = await Promise.all([
      getSystemHealth(),
      getDatabaseStats(),
      getApiStats()
    ])
    
    res.json({
      system: systemHealth,
      database: dbStats,
      api: apiStats,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Detailed health check failed',
      error: error.message,
      timestamp: new Date().toISOString()
    })
  }
})

// SEO endpoints
app.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = process.env.CLIENT_URL || 'http://localhost:3000'
    const sitemap = await generateSitemap(baseUrl)
    res.set('Content-Type', 'text/xml')
    res.send(sitemap)
  } catch (error) {
    console.error('Error generating sitemap:', error)
    res.status(500).send('Error generating sitemap')
  }
})

app.get('/robots.txt', (req, res) => {
  try {
    const baseUrl = process.env.CLIENT_URL || 'http://localhost:3000'
    const robotsTxt = generateRobotsTxt(baseUrl)
    res.set('Content-Type', 'text/plain')
    res.send(robotsTxt)
  } catch (error) {
    console.error('Error generating robots.txt:', error)
    res.status(500).send('Error generating robots.txt')
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📱 Environment: ${process.env.NODE_ENV || 'development'}`)
})