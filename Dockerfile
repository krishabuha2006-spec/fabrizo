FROM node:22-alpine AS builder
WORKDIR /app

COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/
RUN cd backend && npm ci && cd ../frontend && npm ci

COPY backend ./backend
COPY frontend ./frontend
RUN cd frontend && npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/backend ./backend
COPY --from=builder /app/frontend/dist ./frontend/dist

EXPOSE 5000
CMD ["node", "backend/src/index.js"]
