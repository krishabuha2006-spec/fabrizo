import mongoose from 'mongoose';

const specSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const shadeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    hex: { type: String, required: true, trim: true },
    code: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    shortDescription: { type: String, default: '' },
    description: { type: String, default: '' },
    images: [{ type: String }],
    specs: [specSchema],
    shades: [shadeSchema],
    unit: { type: String, enum: ['meter', 'thaan', 'kg'], default: 'meter' },
    moq: { type: String, default: '500 meters' },
    packaging: { type: String, default: 'Standard bale / roll packing with moisture-resistant wrap' },
    applications: [{ type: String }],
    exportDetails: {
      hsCode: { type: String, default: '5407' },
      incoterms: { type: String, default: 'FOB / CIF / EXW' },
      currency: { type: String, default: 'USD' },
      port: { type: String, default: 'Hazira / Nhava Sheva (JNPT)' },
    },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
      keywords: { type: String, default: '' },
    },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', shortDescription: 'text', description: 'text' });

export const Product = mongoose.model('Product', productSchema);

