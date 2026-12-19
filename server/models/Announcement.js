import mongoose from 'mongoose';

const localizedTextSchema = new mongoose.Schema(
  {
    ta: { type: String, default: '' },
    en: { type: String, required: true }
  },
  { _id: false }
);

const announcementSchema = new mongoose.Schema(
  {
    priority: {
      type: String,
      enum: ['high', 'normal'],
      default: 'normal'
    },
    active: {
      type: Boolean,
      default: true
    },
    category: {
      type: localizedTextSchema,
      required: true
    },
    title: {
      type: localizedTextSchema,
      required: true
    },
    date: {
      type: String,
      required: true
    },
    dateFormatted: {
      type: localizedTextSchema,
      required: true
    },
    message: {
      type: localizedTextSchema,
      required: true
    },
    actionLink: {
      type: String,
      default: null
    },
    actionLabel: {
      type: localizedTextSchema,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model('Announcement', announcementSchema);
