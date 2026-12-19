import mongoose from 'mongoose';

const bilingualSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    ta: { type: String, default: '' }
  },
  { _id: false }
);

const siteContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'main',
      unique: true
    },
    forcedBanner: {
      active: { type: Boolean, default: false },
      en: { type: String, default: '' },
      ta: { type: String, default: '' }
    },
    heroTitle: { type: bilingualSchema, default: () => ({ en: '', ta: '' }) },
    heroDescription: { type: bilingualSchema, default: () => ({ en: '', ta: '' }) },
    donationTitle: { type: bilingualSchema, default: () => ({ en: '', ta: '' }) },
    donationDescription: { type: bilingualSchema, default: () => ({ en: '', ta: '' }) },
    updatedBy: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('SiteContent', siteContentSchema);
