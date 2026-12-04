# Aadishiv Fabrizo — B2B Textile Raw Material Trading Platform

Full-stack B2B textile raw material trading platform for **Aadishiv Fabrizo** (Surat, Gujarat), supplying **Grey Material** and **Dyed Material** to saree and dress manufacturers.

## Project Structure

```text
fabrizo/
├── frontend/                 # React + Vite + Tailwind CSS + Framer Motion
│   ├── public/images/        # Brand logo & theme-matched textile imagery
│   ├── src/
│   │   ├── components/       # Navbar, Footer, ProductCard, InquiryForm, ChatWidget, etc.
│   │   ├── context/          # AppContext (catalog hydration, trade mode, i18n, modals)
│   │   ├── i18n/             # English, Hindi, Gujarati translations
│   │   ├── pages/            # Home, Products, ProductDetail, Quality, About, Blog, FAQ, Contact, Admin
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js        # Proxies /api & /uploads to backend :5000
├── backend/                  # Node.js + Express + Mongoose (MongoDB Atlas)
│   ├── src/
│   │   ├── config/           # env.js, db.js (Atlas SRV DNS + Mongoose connection)
│   │   ├── middleware/       # auth.js, rateLimit.js, security.js, upload.js
│   │   ├── models/           # Category, Product, Lead, Blog, Faq, Testimonial, ChatLog, User
│   │   ├── routes/           # publicRoutes, inquiryRoutes, chatRoutes, authRoutes, adminRoutes, seoRoutes
│   │   ├── seed/             # seed.js
│   │   ├── services/         # aiChatService, captchaService, crmService, emailService
│   │   ├── validation/       # Zod schemas
│   │   └── index.js
│   └── package.json
├── .env                      # Environment variables (MongoDB URI, JWT, company config)
├── .env.example
├── Dockerfile
└── package.json
```

## Local Development

1. **Install dependencies**:
   ```powershell
   npm run install:all
   ```
2. **Seed MongoDB database** (creates admin user, categories, products, FAQs, blogs, testimonials):
   ```powershell
   npm run seed
   ```
3. **Run Backend** (Terminal 1 — `http://localhost:5000`):
   ```powershell
   npm run dev:backend
   ```
4. **Run Frontend** (Terminal 2 — `http://localhost:5173`):
   ```powershell
   npm run dev:frontend
   ```

## Production Build & Start

```powershell
npm run build
npm start
```
In production (`NODE_ENV=production`), the Node.js backend serves the built `frontend/dist` bundle alongside `/api/*`.
