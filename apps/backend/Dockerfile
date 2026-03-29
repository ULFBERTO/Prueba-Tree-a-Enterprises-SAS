# ─── STAGE: base ───────────────────────────────────────────────────────────────
FROM node:20-alpine AS base
RUN npm install -g pnpm
WORKDIR /app
COPY package.json ./
RUN pnpm install

# ─── STAGE: development ────────────────────────────────────────────────────────
FROM base AS development
ENV NODE_ENV=development
COPY . .
EXPOSE 4000
CMD ["pnpm", "dev"]

# ─── STAGE: builder ────────────────────────────────────────────────────────────
FROM base AS builder
COPY . .
RUN pnpm build

# ─── STAGE: production ─────────────────────────────────────────────────────────
FROM node:20-alpine AS production
RUN npm install -g pnpm
WORKDIR /app
COPY package.json ./
RUN pnpm install --prod
COPY --from=builder /app/dist ./dist
ENV NODE_ENV=production
EXPOSE 4000
CMD ["node", "dist/index.js"]
