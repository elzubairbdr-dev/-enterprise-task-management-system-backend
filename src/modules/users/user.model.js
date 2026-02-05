const mongoose = require('mongoose');
const { hashPassword, comparePassword } = require("../../utils/utils")

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['admin', 'manager', 'member'],
    default: 'member'
  }
}, {
  timestamps: true
});



userSchema.pre('save', async function(next) 
{
    if(!this.isModified('password')) return next();
    this.password = await hashPassword(this.password, 10);
});

userSchema.methods.comparePassword = async function(candidatePassword) 
{
    return await comparePassword(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);