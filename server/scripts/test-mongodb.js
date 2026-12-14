import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/farmer-tools'

console.log('🔍 Testing MongoDB connection...')
console.log('📍 Connection URI:', MONGODB_URI.replace(/\/\/.*@/, '//***:***@'))

async function testConnection() {
  try {
    console.log('⏳ Connecting to MongoDB...')
    
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // 5 second timeout
    })
    
    console.log('✅ Successfully connected to MongoDB!')
    
    // Test database operations
    const db = mongoose.connection.db
    const collections = await db.listCollections().toArray()
    
    console.log('📊 Database info:')
    console.log(`   Database: ${mongoose.connection.name}`)
    console.log(`   Host: ${mongoose.connection.host}:${mongoose.connection.port}`)
    console.log(`   Collections: ${collections.length}`)
    
    if (collections.length > 0) {
      console.log('   Collection names:', collections.map(c => c.name).join(', '))
    }
    
    // Test a simple operation
    const testCollection = db.collection('test')
    await testCollection.insertOne({ test: true, timestamp: new Date() })
    const testDoc = await testCollection.findOne({ test: true })
    await testCollection.deleteOne({ test: true })
    
    if (testDoc) {
      console.log('✅ Database read/write operations working!')
    }
    
    await mongoose.disconnect()
    console.log('✅ Connection test completed successfully!')
    process.exit(0)
    
  } catch (error) {
    console.error('❌ MongoDB connection failed!')
    console.error('Error:', error.message)
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Troubleshooting tips:')
      console.log('1. Make sure MongoDB is installed and running')
      console.log('2. Check if MongoDB service is started:')
      console.log('   - Windows: net start MongoDB')
      console.log('   - macOS: brew services start mongodb/brew/mongodb-community')
      console.log('   - Linux: sudo systemctl start mongod')
      console.log('3. Or use Docker: docker run -d -p 27017:27017 mongo:latest')
      console.log('4. Or start with npm: npm run mongodb:start')
    }
    
    process.exit(1)
  }
}

testConnection()