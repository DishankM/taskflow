import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a project title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Ensure owner is populated when fetching projects
projectSchema.pre('find', function(next) {
  this.populate('owner', 'name email');
  next();
});

projectSchema.pre('findOne', function(next) {
  this.populate('owner', 'name email');
  next();
});

const Project = mongoose.model('Project', projectSchema);

export default Project;
