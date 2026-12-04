import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    referenceNumber: { type: String, index: true, default: '' },
    type: { type: String, enum: ['general', 'product', 'chat'], required: true },
    subject: { type: String, default: '', trim: true },
    name: { type: String, required: true, trim: true },
    company: { type: String, default: '', trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    city: { type: String, default: '', trim: true },
    state: { type: String, default: '', trim: true },
    country: { type: String, default: 'India', trim: true },
    product: { type: String, default: '', trim: true },
    quantity: { type: String, default: '', trim: true },
    unit: { type: String, default: '', trim: true },
    requiredByDate: { type: String, default: '', trim: true },
    shade: { type: String, default: '', trim: true },
    requestSample: { type: Boolean, default: false },
    fileUrl: { type: String, default: '' },
    message: { type: String, default: '', trim: true },
    mode: { type: String, enum: ['domestic', 'export'], default: 'domestic' },
    exportDetails: {
      hsCode: { type: String, default: '' },
      incoterms: { type: String, default: '' },
      port: { type: String, default: '' },
    },
    sourcePage: { type: String, default: '/' },
    utm: {
      source: { type: String, default: '' },
      medium: { type: String, default: '' },
      campaign: { type: String, default: '' },
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'quoted', 'won', 'lost'],
      default: 'new',
    },
    notes: { type: String, default: '' },
    crmSynced: { type: Boolean, default: false },
    crmSyncError: { type: String, default: '' },
  },
  { timestamps: true }
);

leadSchema.index({ status: 1, createdAt: -1 });

export const Lead = mongoose.model('Lead', leadSchema);
