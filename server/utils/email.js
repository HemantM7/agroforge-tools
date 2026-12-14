import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

// Create transporter
const createTransporter = () => {
  // Use Gmail if credentials are provided, regardless of environment
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    console.log('📧 Using Gmail transporter with user:', process.env.EMAIL_USER)
    return nodemailer.createTransport({
      service: 'gmail',
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 8000,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })
  } else {
    // Fallback configuration for testing
    console.log('📧 Using test transporter (no Gmail credentials)')
    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: 'ethereal.user@ethereal.email',
        pass: 'ethereal.pass'
      }
    })
  }
}

export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    console.log('📧 Attempting to send email to:', to)
    console.log('📧 Subject:', subject)
    console.log('📧 EMAIL_USER configured:', !!process.env.EMAIL_USER)
    console.log('📧 EMAIL_PASS configured:', !!process.env.EMAIL_PASS)

    // If no email credentials, just log the email
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('📧 No email credentials - logging only:')
      console.log('📧 Content:', text || html.replace(/<[^>]*>/g, ''))

      return {
        messageId: 'dev-' + Date.now(),
        accepted: [to],
        rejected: [],
        pending: [],
        response: 'Development mode - email logged'
      }
    }

    console.log('📧 Creating Gmail transporter...')
    const transporter = createTransporter()

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@agroforgetools.com',
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, '') // Strip HTML for text version
    }

    console.log('📧 Sending email...')
    const info = await transporter.sendMail(mailOptions)

    console.log('✅ Email sent successfully!')
    console.log('📧 Message ID:', info.messageId)
    console.log('📧 Accepted:', info.accepted)
    console.log('📧 Rejected:', info.rejected)

    return info
  } catch (error) {
    console.error('❌ Email sending failed:', error.message)
    return {
      messageId: 'email-error-' + Date.now(),
      accepted: [],
      rejected: [to],
      pending: [],
      response: 'Email delivery failed but request continued',
      error: error.message
    }
  }
}

export const sendBulkEmail = async (emails) => {
  const results = []

  for (const email of emails) {
    try {
      const result = await sendEmail(email)
      results.push({ success: true, messageId: result.messageId, to: email.to })
    } catch (error) {
      results.push({ success: false, error: error.message, to: email.to })
    }
  }

  return results
}