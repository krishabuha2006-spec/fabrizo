import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath, pathToFileURL } from 'url';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import morgan from 'morgan';
import mongoose from 'mongoose';

import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { sanitizeInput, noStore } from './middleware/security.js';
import publicRoutes from './routes/publicRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import seoRoutes from './routes/seoRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.resolve(__dirname, '../uploads');
const frontendDist = path.resolve(__dirname, '../../frontend/dist');

export async function createApp() {
  await connectDB();

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
      frameguard: { action: 'sameorigin' },
    })
  );
  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin) return cb(null, true);
        const allowed = [
          env.siteUrl,
          env.clientUrl,
          'https://fabrizo-frontend.vercel.app',
          'https://fabrizo.vercel.app',
          'http://localhost:3000',
          'http://127.0.0.1:3000',
        ];
        if (allowed.includes(origin) || /\.vercel\.app$/.test(origin)) {
          return cb(null, true);
        }
        return cb(null, false);
      },
      credentials: true,
    })
  );
  app.use(compression());
  app.use(morgan(env.isProd ? 'combined' : 'dev'));
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(cookieParser());
  app.use(sanitizeInput);

  // Static uploaded files (force nosniff to prevent MIME confusion)
  app.use(
    '/uploads',
    express.static(uploadsDir, {
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    })
  );

  // Root & Health check
  app.get('/', (_req, res) => {
    res.json({
      ok: true,
      service: `${env.company.name} API`,
      health: '/api/health',
    });
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      dbConnected: mongoose.connection.readyState === 1,
      mongoUriConfigured: Boolean(process.env.MONGODB_URI),
      env: env.nodeEnv,
      company: env.company.name,
    });
  });

  // API routes
  app.use('/api', apiLimiter);
  app.use('/api/public', publicRoutes);
  app.use('/api/inquiries', inquiryRoutes);
  app.use('/api/chat', chatRoutes);
  app.use('/api/auth', noStore, authRoutes);
  app.use('/api/admin', noStore, adminRoutes);

  // SEO & GEO routes (/robots.txt, /sitemap.xml, /llms.txt, /llms-full.txt)
  app.use('/', seoRoutes);

  // In production, serve built React frontend from ../frontend/dist if present
  if (env.isProd && fs.existsSync(path.join(frontendDist, 'index.html'))) {
    app.use(express.static(frontendDist));
    app.get('*', (req, res, next) => {
      if (req.originalUrl.startsWith('/api/')) return next();
      res.sendFile(path.join(frontendDist, 'index.html'));
    });
  }

  // 404 for unknown API routes
  app.use('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  // Global error handler
  app.use((err, _req, res, _next) => {
    console.error('[Server Error]', err);
    res.status(err.status || 500).json({
      error: env.isProd ? 'Internal server error' : err.message,
    });
  });

  return app;
}

let cachedApp = null;

export default async function handler(req, res) {
  if (!cachedApp) {
    cachedApp = await createApp();
  }
  return cachedApp(req, res);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createApp()
    .then((app) => {
      app.listen(env.port, () => {
        console.log(`[Backend] API running at http://localhost:${env.port} (${env.nodeEnv})`);
      });
    })
    .catch((err) => {
      console.error('[Backend] Failed to start:', err);
      process.exit(1);
    });
}
