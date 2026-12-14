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
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agroforge-tools')
    console.log('✅ Connected to MongoDB')

    // Clear existing data
    await Tool.deleteMany({})
    await Story.deleteMany({})
    await Testimonial.deleteMany({})
    await Admin.deleteMany({})
    console.log('🗑️ Cleared existing data')

    // Seed Tools (12 products across all 6 categories)
    const tools = [
      {
        name: 'Forged Boron Steel Plow',
        description: 'Heavy-duty reversible moldboard plow engineered for deep tillage and high-resistance soil turning.',
        category: 'Heavy Equipment',
        price: 1299,
        inStock: true,
        featured: true,
        rating: 4.9,
        reviewCount: 64,
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Heat-treated boron steel blade', 'Adjustable furrow depth', 'Universal 3-point tractor hitch'],
        specifications: { weight: '48 kg', dimensions: '120 x 65 x 75 cm', material: 'High-Carbon Boron Steel', warranty: '5 Years' }
      },
      {
        name: 'Ergonomic Hand Hoe',
        description: 'Lightweight, balanced hand hoe that reduces wrist strain while maximizing daily weeding and soil aeration.',
        category: 'Hand Tools',
        price: 89,
        inStock: true,
        featured: true,
        rating: 4.8,
        reviewCount: 112,
        image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Shock-absorbing ash wood handle', 'Self-sharpening beveled edge', 'Anti-corrosion powder coat'],
        specifications: { weight: '1.2 kg', dimensions: '145 x 16 x 8 cm', material: 'Tempered Carbon Steel & Ash', warranty: 'Lifetime' }
      },
      {
        name: 'Smart IoT Irrigation Controller',
        description: 'Wi-Fi and LoRa-enabled irrigation hub with live weather sync, soil moisture probes, and mobile app control.',
        category: 'Smart Tools',
        price: 449,
        inStock: true,
        featured: true,
        rating: 4.9,
        reviewCount: 38,
        image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Weather-adaptive watering', '8-zone valve control', 'Solar battery backup ready'],
        specifications: { weight: '1.8 kg', dimensions: '24 x 18 x 9 cm', material: 'IP66 Weatherproof Polymer', warranty: '3 Years' }
      },
      {
        name: 'Precision Bypass Pruning Shears',
        description: 'Drop-forged SK5 steel bypass blades with ergonomic non-slip grips for clean orchard and vineyard cuts.',
        category: 'Garden Equipment',
        price: 49,
        inStock: true,
        featured: false,
        rating: 4.8,
        reviewCount: 95,
        image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Titanium-coated SK5 blade', 'Built-in sap groove', 'Single-hand thumb lock'],
        specifications: { weight: '0.32 kg', dimensions: '21 x 6 x 2.5 cm', material: 'SK5 High-Carbon Steel', warranty: 'Lifetime' }
      },
      {
        name: '60V Brushless Field Cutter',
        description: 'High-torque cordless brush cutter built to clear dense undergrowth quietly with zero fuel emissions.',
        category: 'Power Tools',
        price: 349,
        inStock: true,
        featured: false,
        rating: 4.7,
        reviewCount: 51,
        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['60V brushless motor', '3-tooth forged steel blade', 'Dual padded shoulder harness'],
        specifications: { weight: '4.6 kg', dimensions: '175 x 32 x 24 cm', material: 'Aircraft Aluminum & Steel', warranty: '3 Years' }
      },
      {
        name: 'Custom Multi-Row Precision Seeder',
        description: 'Configurable 2-to-6 row seed drill with interchangeable metering plates for wheat, maize, and legumes.',
        category: 'Custom Solutions',
        price: 899,
        inStock: true,
        featured: true,
        rating: 4.9,
        reviewCount: 27,
        image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Precision seed spacing', 'Adjustable row width', 'Heavy-duty galvanized frame'],
        specifications: { weight: '32 kg', dimensions: '110 x 85 x 90 cm', material: 'Galvanized & Carbon Steel', warranty: '5 Years' }
      },
      {
        name: 'Tempered Harvest Sickle Set',
        description: 'Curved serrated high-carbon steel sickles balanced for effortless grain and fodder harvesting.',
        category: 'Hand Tools',
        price: 39,
        inStock: true,
        featured: false,
        rating: 4.7,
        reviewCount: 84,
        image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Micro-serrated edge', 'Contoured hardwood grip', 'Includes leather sheath'],
        specifications: { weight: '0.45 kg', dimensions: '38 x 14 x 3 cm', material: '1075 Carbon Steel', warranty: 'Lifetime' }
      },
      {
        name: 'Cordless Electric Tiller',
        description: 'Compact 40V rotary cultivator with dual steel tines for fast seedbed preparation in greenhouses and plots.',
        category: 'Power Tools',
        price: 279,
        inStock: true,
        featured: false,
        rating: 4.6,
        reviewCount: 43,
        image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['4 forged steel tines', 'Foldable handle', '22 cm working depth'],
        specifications: { weight: '11.5 kg', dimensions: '105 x 38 x 92 cm', material: 'Steel Tines & Poly Housing', warranty: '2 Years' }
      },
      {
        name: 'Heavy-Duty Soil Moisture Probe',
        description: 'Long-range LoRaWAN soil sensor measuring moisture, EC, and root-zone temperature up to 60 cm deep.',
        category: 'Smart Tools',
        price: 199,
        inStock: true,
        featured: false,
        rating: 4.8,
        reviewCount: 29,
        image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['5-year battery life', 'Real-time mobile alerts', 'Stainless steel probes'],
        specifications: { weight: '0.65 kg', dimensions: '65 x 6 x 6 cm', material: '316 Stainless Steel', warranty: '3 Years' }
      },
      {
        name: 'Orchard Telescopic Lopper',
        description: 'Geared compound-action lopper extending from 65 cm to 100 cm for high-branch orchard maintenance.',
        category: 'Garden Equipment',
        price: 74,
        inStock: true,
        featured: false,
        rating: 4.8,
        reviewCount: 57,
        image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['3x compound leverage', 'Telescopic aluminum shafts', 'Cuts branches up to 50 mm'],
        specifications: { weight: '1.6 kg', dimensions: '68-100 x 22 x 4 cm', material: 'Hardened Steel & Alloy', warranty: '5 Years' }
      },
      {
        name: 'Hydraulic Tipping Farm Trailer',
        description: '3-ton agricultural dump trailer with reinforced chassis, heavy-duty axle, and hydraulic lift cylinder.',
        category: 'Heavy Equipment',
        price: 2499,
        inStock: true,
        featured: false,
        rating: 4.9,
        reviewCount: 19,
        image: 'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['3-ton payload capacity', '45-degree hydraulic tip', 'Detachable side panels'],
        specifications: { weight: '620 kg', dimensions: '300 x 175 x 110 cm', material: 'Structural Mild Steel', warranty: '5 Years' }
      },
      {
        name: 'Bespoke Greenhouse Mist Rig',
        description: 'Custom-engineered overhead micro-misting and fertigation manifold tailored to your greenhouse dimensions.',
        category: 'Custom Solutions',
        price: 649,
        inStock: true,
        featured: false,
        rating: 4.9,
        reviewCount: 15,
        image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        features: ['Custom bay sizing', 'Anti-drip brass nozzles', 'Inline nutrient injector'],
        specifications: { weight: '14 kg', dimensions: 'Custom Layout', material: 'UV-Stabilized PE & Brass', warranty: '3 Years' }
      }
    ]

    await Tool.insertMany(tools)
    console.log(`🔧 Seeded ${tools.length} tools`)

    // Seed Stories (5 chapters)
    const stories = [
      {
        title: 'The Beginning',
        year: '1949',
        content: 'In a small blacksmith workshop, our founder began forging tools with nothing but passion, skill, and a vision to help local farmers work more efficiently.',
        chapterOrder: 1,
        published: true,
        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        details: [
          'Started with a hammer, coal forge, and anvil',
          'First customer was a neighboring grain farmer',
          'Handcrafted every blade with meticulous care'
        ]
      },
      {
        title: 'Growing Roots',
        year: '1960s',
        content: 'Word spread quickly about our durable tempered steel. Farmers from neighboring districts visited our workshop, and we expanded our forge to meet demand.',
        chapterOrder: 2,
        published: true,
        image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        details: [
          'Trained our first generation of apprentice smiths',
          'Developed our signature oil-quenching process',
          'Built custom plows for rocky regional soils'
        ]
      },
      {
        title: 'Innovation Era',
        year: '1980s',
        content: 'We embraced precision engineering while preserving our forging heritage, introducing ergonomic handles and lightweight high-carbon alloys.',
        chapterOrder: 3,
        published: true,
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        details: [
          'Introduced CAD design for precision geometry',
          'Developed lightweight boron-steel alloys',
          'Launched our first powered cultivator line'
        ]
      },
      {
        title: 'Empowering Farmers',
        year: '2000s',
        content: 'AgroForge Tools reached farming cooperatives across 25+ countries, paired with hands-on maintenance workshops and field demonstrations.',
        chapterOrder: 4,
        published: true,
        image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        details: [
          'Expanded to international agricultural markets',
          'Launched farmer training and tool-care clinics',
          'Established ISO-certified quality testing'
        ]
      },
      {
        title: 'Future Vision',
        year: '2020s',
        content: 'Today, we pioneer smart farming equipment with IoT soil telemetry, solar-ready controllers, and sustainable manufacturing for the next generation.',
        chapterOrder: 5,
        published: true,
        image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        details: [
          'Smart irrigation with real-time IoT connectivity',
          'Eco-conscious forging and recycled steel',
          'Data-driven precision farming solutions'
        ]
      }
    ]

    await Story.insertMany(stories)
    console.log(`📖 Seeded ${stories.length} stories`)

    // Seed Testimonials (6 approved testimonials)
    const testimonials = [
      {
        name: 'Rajesh Patel',
        message: 'The Forged Boron Steel Plow increased my field preparation speed by 30% without a single weld failure.',
        location: 'Gujarat, India',
        farmType: 'Crop Farming',
        rating: 5,
        featured: true,
        approved: true
      },
      {
        name: 'Anita Devi',
        message: 'Their Tempered Harvest Sickles and Ergonomic Hand Hoes are so balanced and durable. My whole team prefers them.',
        location: 'Uttar Pradesh, India',
        farmType: 'Organic',
        rating: 5,
        featured: true,
        approved: true
      },
      {
        name: 'John Miller',
        message: 'Excellent quality tools with real attention to detail. The pruning shears still hold an edge after two full orchard seasons.',
        location: 'California, USA',
        farmType: 'Mixed Farming',
        rating: 5,
        featured: true,
        approved: true
      },
      {
        name: 'Maria Santos',
        message: 'The Smart IoT Irrigation Controller cut our water usage by 28% while keeping our coffee seedlings healthier than ever.',
        location: 'São Paulo, Brazil',
        farmType: 'Crop Farming',
        rating: 5,
        featured: true,
        approved: true
      },
      {
        name: 'Vikram Deshmukh',
        message: 'We ordered the Custom Multi-Row Precision Seeder for soybean planting—uniform spacing and zero seed jamming.',
        location: 'Madhya Pradesh, India',
        farmType: 'Crop Farming',
        rating: 5,
        featured: false,
        approved: true
      },
      {
        name: 'Elena Kowalski',
        message: 'Reliable equipment and responsive support. Our greenhouse mist rig was tailored to our exact bay layout.',
        location: 'Lublin, Poland',
        farmType: 'Organic',
        rating: 4,
        featured: false,
        approved: true
      }
    ]

    await Testimonial.insertMany(testimonials)
    console.log(`💬 Seeded ${testimonials.length} testimonials`)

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
