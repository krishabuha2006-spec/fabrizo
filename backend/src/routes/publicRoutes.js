import { Router } from 'express';
import { env } from '../config/env.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Blog } from '../models/Blog.js';
import { Faq } from '../models/Faq.js';
import { Testimonial } from '../models/Testimonial.js';

const router = Router();

router.get('/site-config', (_req, res) => {
  res.json({
    company: env.company,
    siteUrl: env.siteUrl,
  });
});

router.get('/categories', async (_req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ order: 1, name: 1 }).lean();
    res.json(categories);
  } catch (err) {
    next(err);
  }
});

router.get('/products', async (req, res, next) => {
  try {
    const { category, search, featured, unit } = req.query;
    const filter = { status: 'published' };

    if (category) {
      const cat = await Category.findOne({ slug: String(category).toLowerCase() }).lean();
      if (!cat) return res.json([]);
      filter.category = cat._id;
    }
    if (featured === 'true') filter.featured = true;
    if (unit) filter.unit = String(unit);
    if (search) {
      const rx = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { name: rx },
        { shortDescription: rx },
        { description: rx },
        { applications: rx },
        { 'specs.value': rx },
      ];
    }

    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

router.get('/products/:slug', async (req, res, next) => {
  try {
    const product = await Product.findOne({
      slug: req.params.slug.toLowerCase(),
      status: 'published',
    })
      .populate('category', 'name slug')
      .lean();

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const related = await Product.find({
      _id: { $ne: product._id },
      status: 'published',
    })
      .populate('category', 'name slug')
      .limit(4)
      .lean();

    res.json({ product, related });
  } catch (err) {
    next(err);
  }
});

router.get('/blogs', async (_req, res, next) => {
  try {
    const blogs = await Blog.find({ status: 'published' })
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean();
    res.json(blogs);
  } catch (err) {
    next(err);
  }
});

router.get('/blogs/:slug', async (req, res, next) => {
  try {
    const blog = await Blog.findOne({
      slug: req.params.slug.toLowerCase(),
      status: 'published',
    }).lean();
    if (!blog) return res.status(404).json({ error: 'Article not found' });
    res.json(blog);
  } catch (err) {
    next(err);
  }
});

router.get('/faqs', async (_req, res, next) => {
  try {
    const faqs = await Faq.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean();
    res.json(faqs);
  } catch (err) {
    next(err);
  }
});

router.get('/testimonials', async (_req, res, next) => {
  try {
    const testimonials = await Testimonial.find({ isActive: true })
      .sort({ createdAt: -1 })
      .lean();
    res.json(testimonials);
  } catch (err) {
    next(err);
  }
});

export default router;

