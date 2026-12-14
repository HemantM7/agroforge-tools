import mongoose from 'mongoose'

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
    maxlength: [100, 'Location cannot exceed 100 characters']
  },
  message: {
    type: String,
    required: [true, 'Testimonial message is required'],
    maxlength: [500, 'Message cannot exceed 500 characters']
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  avatar: {
    type: String,
    default: ''
  },
  videoLink: {
    type: String,
    default: ''
  },
  farmType: {
    type: String,
    enum: ['Crop Farming', 'Livestock', 'Dairy', 'Organic', 'Mixed Farming', 'Other'],
    default: 'Other'
  },
  toolsUsed: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tool'
  }],
  featured: {
    type: Boolean,
    default: false
  },
  approved: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
})

// Index for featured testimonials
testimonialSchema.index({ featured: -1, approved: -1, createdAt: -1 })

export default mongoose.model('Testimonial', testimonialSchema)