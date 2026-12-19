import mongoose from 'mongoose';

const galleryOtpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  otpHash: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300 // Automatically expires after 5 minutes
  }
});

export default mongoose.model('GalleryOtp', galleryOtpSchema);
