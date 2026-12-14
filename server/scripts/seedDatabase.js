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
        content: 'In 1952, our founder John Miller started with a simple dream: to create tools that would last generations. Working from a small forge in rural Iowa, he began crafting hand tools for local farmers...',
        chapter: 1,
        isPublished: true,
        imageUrl: '/images/story-chapter-1.jpg'
      },
      {
        title: 'Innovation Meets Tradition',
        content: 'By the 1980s, we had grown from a one-man operation to a family business. John\'s son, Michael, brought new ideas about ergonomics and efficiency while maintaining the quality craftsmanship...',
        chapter: 2,
        isPublished: true,
        imageUrl: '/images/story-chapter-2.jpg'
      },
      {
        title: 'The Digital Age of Farming',
        content: 'Today, we combine traditional craftsmanship with cutting-edge technology. Our smart tools help farmers optimize their work while maintaining the durability and reliability our brand is known for...',
        chapter: 3,
        isPublished: true,
        imageUrl: '/images/story-chapter-3.jpg'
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
      email: 'admin@farmertools.com',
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