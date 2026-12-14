import mongoose from 'mongoose'

const toolSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Tool name is required'],
    trim: true,
    maxlength: [100, 'Tool name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Tool description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Hand Tools', 'Power Tools', 'Garden Equipment', 'Smart Tools', 'Heavy Equipment', 'Custom Solutions']
  },
  image: {
    type: String,
    required: [true, 'Image URL is required']
  },
  images: [{
    type: String
  }],
  specifications: {
    weight: String,
    dimensions: String,
    material: String,
    warranty: String
  },
  features: [{
    type: String
  }],
  inStock: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
})

// Index for search functionality
toolSchema.index({ name: 'text', description: 'text', category: 'text' })

export default mongoose.model('Tool', toolSchema)