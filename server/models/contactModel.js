import validator from "validator"

// models/Contact.js
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    validate:[validator.isEmail,"please enter valid email address"]
  },
  phone: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true
  }
}, {
  timestamps: true // adds createdAt and updatedAt
});

const Contact = mongoose.model('Contact', contactSchema);

export default Contact