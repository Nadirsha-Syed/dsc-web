// server/models/User.js
const mongoose = require('mongoose');

// This defines what a "Member" looks like in our database
const userSchema = new mongoose.Schema({
  googleId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  picture: String,
  role: { 
    type: String, 
    default: 'member' // Default role for new signups
  },
  joinedAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('User', userSchema);