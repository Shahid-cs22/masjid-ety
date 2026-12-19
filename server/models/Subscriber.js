import mongoose from 'mongoose';

const subscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    name: {
      type: String,
      trim: true,
      default: ''
    },
    passwordHash: {
      type: String,
      default: ''
    },
    language: {
      type: String,
      enum: ['ta', 'en'],
      default: 'en'
    }
  },
  { timestamps: true }
);

export default mongoose.model('Subscriber', subscriberSchema);
