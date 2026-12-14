import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Tool from '../models/Tool.js'
import Story from '../models/Story.js'
import Testimonial from '../models/Testimonial.js'
import Admin from '../models/Admin.js'
import { hashPassword } from '../utils/auth.js'

dotenv.config()

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/farmer-tools')
    console.log('✅ Connected to MongoDB')

    // Clear existing data
    await Tool.deleteMany({})
    await Story.deleteMany({})
    await Testimonial.deleteMany({})
    await Admin.deleteMany({})
    console.log('🗑️ Cleared existing data')

    // Seed Tools
    const tools = [
      {
        name: 'Premium Hand Plow',
        description: 'Durable hand plow perfect for small to medium gardens. Ergonomic design reduces strain.',
        category: 'Hand Tools',
        price: 89.99,
        inStock: true,
        featured: true,
        rating: 4.8,
        reviewCount: 42,
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Forged high-carbon steel', 'Ergonomic ash handle', 'Rust-resistant finish']
      },
      {
        name: 'Smart Irrigation Controller',
        description: 'IoT-enabled irrigation system with weather monitoring and mobile app control.',
        category: 'Smart Tools',
        price: 299.99,
        inStock: true,
        featured: true,
        rating: 4.9,
        reviewCount: 31,
        image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Wi-Fi & LoRa connectivity', 'Automated rain delay', 'Solar-ready']
      },
      {
        name: 'Professional Pruning Shears',
        description: 'High-carbon steel blades with comfortable grip handles. Perfect for precision pruning.',
        category: 'Hand Tools',
        price: 45.99,
        inStock: true,
        featured: true,
        rating: 4.7,
        reviewCount: 68,
        image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Precision bypass blade', 'Non-slip cushion grip', 'Safety lock']
      }
    ]

    await Tool.insertMany(tools)
    console.log('🔧 Seeded tools')

    // Seed Stories
    const stories = [
      {
        title: 'The Beginning: A Blacksmith\'s Dream',
        year: '1949',
        content: 'In 1949, our founder started with a simple dream: to forge tools that would last generations. Working from a small workshop, he began crafting hand tools for local farmers.',
        chapterOrder: 1,
        published: true,
        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        details: ['Started with hammer and anvil', 'Hand-forged every blade']
      },
      {
        title: 'Innovation Meets Tradition',
        year: '1980s',
        content: 'By the 1980s, we had grown into a trusted regional manufacturer, bringing ergonomic engineering and precision tempering to our classic designs.',
        chapterOrder: 2,
        published: true,
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        details: ['Precision CAD engineering', 'Lightweight alloy compositions']
      },
      {
        title: 'The Digital Age of Farming',
        year: '2020s',
        content: 'Today, AgroForge Tools combines traditional craftsmanship with smart IoT sensors and sustainable manufacturing to empower modern farmers worldwide.',
        chapterOrder: 3,
        published: true,
        image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        details: ['Smart IoT irrigation', 'Sustainable manufacturing']
      }
    ]

    await Story.insertMany(stories)
    console.log('📖 Seeded stories')

    // Seed Testimonials
    const testimonials = [
      {
        name: 'Rajesh Patel',
        message: 'The new plough design increased my productivity by 30%! Great craftsmanship.',
        location: 'Gujarat, India',
        rating: 5,
        approved: true
      },
      {
        name: 'Anita Devi',
        message: 'Their custom sickles are so efficient and durable. Highly recommended!',
        location: 'Uttar Pradesh, India',
        rating: 5,
        approved: true
      },
      {
        name: 'John Miller',
        message: 'Excellent quality tools with real attention to detail. My favorite brand!',
        location: 'California, USA',
        rating: 4,
        approved: true
      }
    ]

    await Testimonial.insertMany(testimonials)
    console.log('💬 Seeded testimonials')

    // Seed Admin User
    const hashedPassword = await hashPassword('admin123')
    const admin = new Admin({
      username: 'admin',
      email: 'admin@agroforgetools.com',
      password: hashedPassword,
      role: 'admin'
    })

    await admin.save()
    console.log('👤 Created admin user (username: admin, password: admin123)')

    console.log('🎉 Database seeded successfully!')
    process.exit(0)

  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedData()