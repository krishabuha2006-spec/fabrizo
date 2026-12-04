FROM node:22-alpine AS builder
WORKDIR /app

COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/
RUN cd backend && npm ci && cd ../frontend && npm ci

COPY backend ./backend
COPY frontend ./frontend
COPY start-prod.mjs ./start-prod.mjs
RUN cd frontend && npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/backend ./backend
COPY --from=builder /app/frontend/.next ./frontend/.next
COPY --from=builder /app/frontend/public ./frontend/public
COPY --from=builder /app/frontend/package*.json ./frontend/
COPY --from=builder /app/frontend/node_modules ./frontend/node_modules
COPY --from=builder /app/frontend/next.config.mjs ./frontend/next.config.mjs
COPY --from=builder /app/start-prod.mjs ./start-prod.mjs

EXPOSE 3000
CMD ["node", "start-prod.mjs"]
