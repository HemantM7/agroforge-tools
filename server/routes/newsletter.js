import express from 'express'
import { body, validationResult } from 'express-validator'
import { sendEmail } from '../utils/email.js'

const router = express.Router()

// In-memory storage for demo (use database in production)
const subscribers = new Set()

// POST /api/newsletter/subscribe - Subscribe to newsletter
router.post('/subscribe',
  [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email address')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ 
          message: 'Invalid email address',
          errors: errors.array() 
        })
      }

      const { email } = req.body

      // Check if already subscribed
      if (subscribers.has(email)) {
        return res.status(409).json({ 
          message: 'Email already subscribed to our newsletter' 
        })
      }

      // Add to subscribers
      subscribers.add(email)

      // Send welcome & admin emails in background (non-blocking)
      const clientUrl = process.env.CLIENT_URL || 'https://agroforge-tools.vercel.app'
      const welcomeEmailContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #2E7D32, #4CAF50); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">Welcome to AgroForge Tools!</h1>
          </div>
          
          <div style="padding: 30px; background: #f9f9f9;">
            <h2 style="color: #2E7D32; margin-top: 0;">Thank you for subscribing!</h2>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6;">
              We're excited to have you join our community of farmers and agricultural enthusiasts. 
              You'll now receive:
            </p>
            
            <ul style="color: #333; line-height: 1.8;">
              <li>Latest product updates and new tool releases</li>
              <li>Exclusive farming tips and best practices</li>
              <li>Special offers and early access to sales</li>
              <li>Success stories from farmers worldwide</li>
            </ul>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6;">
              Stay tuned for our next newsletter, and don't hesitate to reach out if you have any questions!
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${clientUrl}/products" 
                 style="background: #2E7D32; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                Explore Our Products
              </a>
            </div>
          </div>
          
          <div style="background: #2E7D32; padding: 20px; text-align: center;">
            <p style="color: white; margin: 0; font-size: 14px;">
              📧 info@agroforgetools.com | 📞 +1 (555) 123-4567
            </p>
            <p style="color: #ccc; margin: 10px 0 0 0; font-size: 12px;">
              You can unsubscribe at any time by replying to any of our emails.
            </p>
          </div>
        </div>
      `

      const adminNotificationContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #F9A825; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">New Newsletter Subscription</h1>
          </div>
          
          <div style="padding: 30px; background: #f9f9f9;">
            <h3 style="color: #2E7D32;">Subscription Details:</h3>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subscribed on:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>Total Subscribers:</strong> ${subscribers.size}</p>
          </div>
        </div>
      `

      Promise.allSettled([
        sendEmail({
          to: email,
          subject: 'Welcome to AgroForge Tools Newsletter!',
          html: welcomeEmailContent
        }),
        sendEmail({
          to: process.env.ADMIN_EMAIL || 'admin@agroforgetools.com',
          subject: 'New Newsletter Subscription',
          html: adminNotificationContent
        })
      ]).catch((err) => console.error('Background newsletter email error:', err))

      res.status(201).json({ 
        message: 'Successfully subscribed to newsletter!',
        subscriberCount: subscribers.size
      })

    } catch (error) {
      console.error('Error subscribing to newsletter:', error)
      res.status(500).json({ 
        message: 'Failed to subscribe to newsletter. Please try again later.',
        error: error.message 
      })
    }
  }
)

// GET /api/newsletter/stats - Get newsletter statistics (Admin only)
router.get('/stats', (req, res) => {
  res.json({
    totalSubscribers: subscribers.size,
    subscribers: Array.from(subscribers) // In production, don't expose emails
  })
})

export default router