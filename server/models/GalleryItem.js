import mongoose from 'mongoose';

const localizedTextSchema = new mongoose.Schema(
  {
    ta: { type: String, default: '' },
    en: { type: String, required: true }
  },
  { _id: false }
);

const galleryItemSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      enum: ['masjid', 'eid', 'ramadan', 'youth', 'community'],
      required: true
    },
    src: {
      type: String,
      required: true
    },
    title: {
      type: localizedTextSchema,
      required: true
    },
    caption: {
      type: localizedTextSchema,
      default: () => ({ ta: '', en: '' })
    },
    year: {
      type: String,
      default: () => String(new Date().getFullYear())
    },
    uploadedBy: {
      type: String,
      default: 'admin'
    }
  },
  { timestamps: true }
);

export default mongoose.model('GalleryItem', galleryItemSchema);
