#!/usr/bin/env node

import { spawn } from 'child_process'
import { platform } from 'os'
import { existsSync } from 'fs'

console.log('🔍 Checking MongoDB installation...')

const isWindows = platform() === 'win32'
const isMac = platform() === 'darwin'
const isLinux = platform() === 'linux'

// Check if MongoDB is installed
function checkMongoInstallation() {
  return new Promise((resolve) => {
    const mongod = spawn(isWindows ? 'mongod.exe' : 'mongod', ['--version'], { stdio: 'pipe' })
    
    mongod.on('close', (code) => {
      resolve(code === 0)
    })
    
    mongod.on('error', () => {
      resolve(false)
    })
  })
}

// Check if MongoDB is running
function checkMongoRunning() {
  return new Promise((resolve) => {
    const mongo = spawn(isWindows ? 'mongo.exe' : 'mongosh', ['--eval', 'db.runCommand("ping")'], { stdio: 'pipe' })
    
    mongo.on('close', (code) => {
      resolve(code === 0)
    })
    
    mongo.on('error', () => {
      resolve(false)
    })
  })
}

// Start MongoDB
function startMongoDB() {
  return new Promise((resolve, reject) => {
    console.log('🚀 Starting MongoDB...')
    
    const mongod = spawn(isWindows ? 'mongod.exe' : 'mongod', [], { 
      stdio: 'inherit',
      detached: !isWindows
    })
    
    if (!isWindows) {
      mongod.unref()
    }
    
    setTimeout(() => {
      resolve(mongod)
    }, 3000)
  })
}

async function main() {
  try {
    const isInstalled = await checkMongoInstallation()
    
    if (!isInstalled) {
      console.log('❌ MongoDB is not installed or not in PATH')
      console.log('\n📥 Installation instructions:')
      
      if (isWindows) {
        console.log('Windows:')
        console.log('1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community')
        console.log('2. Run the installer and follow the setup wizard')
        console.log('3. Add MongoDB bin directory to your PATH')
        console.log('4. Or use Chocolatey: choco install mongodb')
      } else if (isMac) {
        console.log('macOS:')
        console.log('1. Install using Homebrew: brew tap mongodb/brew && brew install mongodb-community')
        console.log('2. Or download from: https://www.mongodb.com/try/download/community')
      } else if (isLinux) {
        console.log('Linux (Ubuntu/Debian):')
        console.log('1. sudo apt-get update')
        console.log('2. sudo apt-get install -y mongodb')
        console.log('3. Or follow official guide: https://docs.mongodb.com/manual/installation/')
      }
      
      console.log('\n🐳 Alternative: Use Docker')
      console.log('docker run -d -p 27017:27017 --name mongodb mongo:latest')
      
      return
    }
    
    console.log('✅ MongoDB is installed')
    
    const isRunning = await checkMongoRunning()
    
    if (isRunning) {
      console.log('✅ MongoDB is already running')
      return
    }
    
    console.log('⚠️  MongoDB is not running')
    
    // Try to start MongoDB
    await startMongoDB()
    
    // Wait a bit and check again
    setTimeout(async () => {
      const isNowRunning = await checkMongoRunning()
      if (isNowRunning) {
        console.log('✅ MongoDB started successfully')
      } else {
        console.log('❌ Failed to start MongoDB automatically')
        console.log('\n🔧 Manual start commands:')
        if (isWindows) {
          console.log('Windows: mongod --dbpath C:\\data\\db')
        } else {
          console.log('Unix/Linux/macOS: sudo mongod')
          console.log('Or: brew services start mongodb/brew/mongodb-community (macOS with Homebrew)')
        }
      }
    }, 5000)
    
  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

main()