import mongoose from 'mongoose'

const storySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Story title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  year: {
    type: String,
    required: [true, 'Year is required']
  },
  content: {
    type: String,
    required: [true, 'Story content is required'],
    maxlength: [1000, 'Content cannot exceed 1000 characters']
  },
  image: {
    type: String,
    required: [true, 'Image URL is required']
  },
  details: [{
    type: String,
    maxlength: [200, 'Detail cannot exceed 200 characters']
  }],
  chapterOrder: {
    type: Number,
    required: true
  },
  published: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

// Create unique index for chapter order
storySchema.index({ chapterOrder: 1 }, { unique: true })

export default mongoose.model('Story', storySchema)