import { Router } from 'express';
import { requireAdmin } from '../middleware/auth.js';
import { validateObjectId } from '../middleware/security.js';
import { upload, persistUploadedFile } from '../middleware/upload.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Blog } from '../models/Blog.js';
import { Faq } from '../models/Faq.js';
import { Testimonial } from '../models/Testimonial.js';
import { Lead } from '../models/Lead.js';

const router = Router();
router.use(requireAdmin);
router.param('id', validateObjectId);

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Dashboard Stats
router.get('/stats', async (_req, res, next) => {
  try {
    const [categories, products, blogs, faqs, testimonials, leads, newLeads] = await Promise.all([
      Category.countDocuments(),
      Product.countDocuments(),
      Blog.countDocuments(),
      Faq.countDocuments(),
      Testimonial.countDocuments(),
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'new' }),
    ]);
    res.json({ categories, products, blogs, faqs, testimonials, leads, newLeads });
  } catch (err) {
    next(err);
  }
});

// Upload image
router.post('/upload', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file provided' });
    const url = await persistUploadedFile(req.file);
    res.json({ url });
  } catch (err) {
    next(err);
  }
});

// Categories CRUD
router.get('/categories', async (_req, res, next) => {
  try {
    const items = await Category.find().sort({ order: 1, name: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/categories', async (req, res, next) => {
  try {
    const data = { ...req.body, slug: req.body.slug ? slugify(req.body.slug) : slugify(req.body.name) };
    const created = await Category.create(data);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/categories/:id', async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (data.slug) data.slug = slugify(data.slug);
    const updated = await Category.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!updated) return res.status(404).json({ error: 'Category not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/categories/:id', async (req, res, next) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// Products CRUD
router.get('/products', async (_req, res, next) => {
  try {
    const items = await Product.find()
      .populate('category', 'name slug')
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/products', async (req, res, next) => {
  try {
    const data = { ...req.body, slug: req.body.slug ? slugify(req.body.slug) : slugify(req.body.name) };
    const created = await Product.create(data);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/products/:id', async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (data.slug) data.slug = slugify(data.slug);
    const updated = await Product.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/products/:id', async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// Blogs CRUD
router.get('/blogs', async (_req, res, next) => {
  try {
    const items = await Blog.find().sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/blogs', async (req, res, next) => {
  try {
    const data = { ...req.body, slug: req.body.slug ? slugify(req.body.slug) : slugify(req.body.title) };
    const created = await Blog.create(data);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/blogs/:id', async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (data.slug) data.slug = slugify(data.slug);
    const updated = await Blog.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!updated) return res.status(404).json({ error: 'Blog not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/blogs/:id', async (req, res, next) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// FAQs CRUD
router.get('/faqs', async (_req, res, next) => {
  try {
    const items = await Faq.find().sort({ order: 1, createdAt: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/faqs', async (req, res, next) => {
  try {
    const created = await Faq.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/faqs/:id', async (req, res, next) => {
  try {
    const updated = await Faq.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'FAQ not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/faqs/:id', async (req, res, next) => {
  try {
    await Faq.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// Testimonials CRUD
router.get('/testimonials', async (_req, res, next) => {
  try {
    const items = await Testimonial.find().sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/testimonials', async (req, res, next) => {
  try {
    const created = await Testimonial.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/testimonials/:id', async (req, res, next) => {
  try {
    const updated = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Testimonial not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/testimonials/:id', async (req, res, next) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// Leads / Inquiries management + CSV Export
router.get('/leads', async (req, res, next) => {
  try {
    const { status, type, search } = req.query;
    const filter = {};
    if (status) filter.status = String(status);
    if (type) filter.type = String(type);
    if (search) {
      const rx = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { name: rx },
        { company: rx },
        { email: rx },
        { phone: rx },
        { city: rx },
        { product: rx },
      ];
    }
    const leads = await Lead.find(filter).sort({ createdAt: -1 }).lean();
    res.json(leads);
  } catch (err) {
    next(err);
  }
});

router.patch('/leads/:id', async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const update = {};
    if (status) update.status = status;
    if (typeof notes === 'string') update.notes = notes;
    const updated = await Lead.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ error: 'Lead not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.get('/leads/export/csv', async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { status: String(status) } : {};
    const leads = await Lead.find(filter).sort({ createdAt: -1 }).lean();

    const headers = [
      'ID',
      'Date',
      'Type',
      'Status',
      'Name',
      'Company',
      'Email',
      'Phone',
      'City',
      'Country',
      'Product',
      'Quantity',
      'Unit',
      'Shade',
      'SampleRequested',
      'Mode',
      'Message',
    ];

    const escapeCsv = (val) => {
      const str = String(val ?? '').replace(/"/g, '""');
      const safe = /^[=+\-@]/.test(str) ? `'${str}` : str;
      return `"${safe}"`;
    };
    const rows = leads.map((l) =>
      [
        l._id,
        new Date(l.createdAt).toISOString(),
        l.type,
        l.status,
        l.name,
        l.company,
        l.email,
        l.phone,
        l.city,
        l.country,
        l.product,
        l.quantity,
        l.unit,
        l.shade,
        l.requestSample ? 'Yes' : 'No',
        l.mode,
        l.message,
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="inquiries-export.csv"');
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

export default router;

