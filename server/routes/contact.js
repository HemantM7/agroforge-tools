import express from 'express'
import { validationResult } from 'express-validator'
import Inquiry from '../models/Inquiry.js'
import { sendEmail } from '../utils/email.js'
import { validateContact } from '../utils/validation.js'

const router = express.Router()

// POST /api/contact - Submit contact form
router.post('/',
  validateContact,
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { name, email, phone, subject, message, inquiryType } = req.body
      const resolvedSubject = (subject && subject.trim()) || `${inquiryType || 'General'} Inquiry from ${name}`

      // Create inquiry record
      const inquiry = new Inquiry({
        name,
        email,
        phone,
        subject: resolvedSubject,
        message,
        inquiryType: inquiryType || 'General'
      })

      await inquiry.save()

      // Send confirmation & admin emails in background (non-blocking)
      const clientUrl = process.env.CLIENT_URL || 'https://agroforge-tools.vercel.app'
      const customerEmailContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #2E7D32, #4CAF50); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">Thank You for Contacting Us!</h1>
          </div>
          
          <div style="padding: 30px; background: #f9f9f9;">
            <p style="font-size: 16px; color: #333;">Dear ${name},</p>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6;">
              Thank you for reaching out to AgroForge Tools. We have received your inquiry and our team will get back to you within 24 hours.
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #2E7D32; margin-top: 0;">Your Inquiry Details:</h3>
              <p><strong>Subject:</strong> ${resolvedSubject}</p>
              <p><strong>Type:</strong> ${inquiryType || 'General'}</p>
              <p><strong>Message:</strong></p>
              <p style="background: #f5f5f5; padding: 15px; border-radius: 4px;">${message}</p>
            </div>
            
            <p style="font-size: 16px; color: #333;">
              In the meantime, feel free to explore our <a href="${clientUrl}/products" style="color: #2E7D32;">product catalog</a> or learn more about our <a href="${clientUrl}/story" style="color: #2E7D32;">company story</a>.
            </p>
            
            <p style="font-size: 16px; color: #333;">
              Best regards,<br>
              The AgroForge Tools Team
            </p>
          </div>
          
          <div style="background: #2E7D32; padding: 20px; text-align: center;">
            <p style="color: white; margin: 0;">
              📧 info@agroforgetools.com | 📞 +1 (555) 123-4567
            </p>
          </div>
        </div>
      `

      const adminEmailContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #F9A825; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">New Contact Form Submission</h1>
          </div>
          
          <div style="padding: 30px; background: #f9f9f9;">
            <h3 style="color: #2E7D32;">Contact Details:</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Subject:</strong> ${resolvedSubject}</p>
            <p><strong>Inquiry Type:</strong> ${inquiryType || 'General'}</p>
            
            <h3 style="color: #2E7D32;">Message:</h3>
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #2E7D32;">
              ${message}
            </div>
            
            <p style="margin-top: 20px; font-size: 14px; color: #666;">
              Submitted on: ${new Date().toLocaleString()}
            </p>
          </div>
        </div>
      `

      Promise.allSettled([
        sendEmail({
          to: email,
          subject: 'Thank you for contacting AgroForge Tools',
          html: customerEmailContent
        }),
        sendEmail({
          to: process.env.ADMIN_EMAIL || 'admin@agroforgetools.com',
          subject: `New Contact Form: ${resolvedSubject}`,
          html: adminEmailContent
        })
      ]).catch((err) => console.error('Background email error:', err))

      res.status(201).json({ 
        message: 'Thank you for your message! We will get back to you soon.',
        inquiryId: inquiry._id
      })

    } catch (error) {
      console.error('Error submitting contact form:', error)
      res.status(500).json({ 
        message: 'Sorry, there was an error sending your message. Please try again later.',
        error: error.message 
      })
    }
  }
)

// GET /api/contact/test-email - Test email functionality
router.get('/test-email', async (req, res) => {
  try {
    console.log('🧪 Testing email functionality...')
    
    const result = await sendEmail({
      to: process.env.ADMIN_EMAIL || 'test@example.com',
      subject: 'Test Email from Farmer Tools App',
      html: '<h1>Test Email</h1><p>If you receive this, email is working!</p>',
      text: 'Test Email - If you receive this, email is working!'
    })
    
    res.json({
      success: true,
      message: 'Test email sent successfully',
      result: result
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Test email failed',
      error: error.message
    })
  }
})

// GET /api/contact/inquiries - Get all inquiries (Admin only)
router.get('/inquiries', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      priority,
      inquiryType 
    } = req.query

    const filter = {}
    if (status) filter.status = status
    if (priority) filter.priority = priority
    if (inquiryType) filter.inquiryType = inquiryType

    const inquiries = await Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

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

export default router