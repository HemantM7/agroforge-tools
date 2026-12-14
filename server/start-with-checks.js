import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/farmer-tools'

console.log('🌾 Farmer Tools Server Startup')
console.log('==============================')

async function startServer() {
  try {
    // Test MongoDB connection first
    console.log('🔍 Checking MongoDB connection...')
    
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    })
    
    console.log('✅ MongoDB connection successful!')
    await mongoose.disconnect()
    
    // Start the main server
    console.log('🚀 Starting main server...')
    await import('./index.js')
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message)
    
    if (error.message.includes('IP') || error.message.includes('whitelist')) {
      console.log('\n🔧 MongoDB Atlas IP Whitelist Issue:')
      console.log('1. Go to https://cloud.mongodb.com/')
      console.log('2. Navigate to Network Access')
      console.log('3. Add your current IP address')
      console.log('4. Or add 0.0.0.0/0 for development (allows all IPs)')
      console.log('')
      console.log('� StaIrting server without database for now...')
      
      // Start server without database connection for development
      await import('./index.js')
    } else if (error.message.includes('ECONNREFUSED')) {
      console.log('\n🔧 MongoDB Setup Required:')
      console.log('Choose one of these options:')
      console.log('')
      console.log('1. 📥 Install MongoDB locally:')
      console.log('   - Windows: choco install mongodb')
      console.log('   - macOS: brew install mongodb-community')
      console.log('   - Linux: sudo apt-get install mongodb')
      console.log('')
      console.log('2. ☁️  Use MongoDB Atlas (Cloud):')
      console.log('   - Sign up at https://www.mongodb.com/atlas')
      console.log('   - Update MONGODB_URI in server/.env')
      console.log('')
      console.log('🚀 Starting server without database for now...')
      
      // Start server without database connection for development
      await import('./index.js')
    } else {
      console.error('Unexpected error:', error)
      process.exit(1)
    }
  }
}

startServer()