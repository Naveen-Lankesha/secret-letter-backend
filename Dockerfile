# syntax=docker/dockerfile:1

# Multi-stage build for a TypeScript Node.js API using a distroless runtime.

# --- deps (install all deps incl. dev for build) ---
FROM node:20-bookworm-slim AS deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# --- build (compile TS -> dist) ---
FROM node:20-bookworm-slim AS build
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY tsconfig.json ./
COPY src ./src

RUN npm run build

# --- prod-deps (install production-only deps) ---
FROM node:20-bookworm-slim AS prod-deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# --- runtime (distroless) ---
FROM gcr.io/distroless/nodejs20-debian12:nonroot AS runtime
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000
ENV MONGODB_URI=mongodb+srv://lankeshaghn_db_user:EZBXhbhwQWfXTCEa@cluster0.w0gscg5.mongodb.net/?appName=Cluster0
ENV JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
ENV ENCRYPTION_KEY=your-32-char-encryption-key-here-change-this

# App runtime needs production node_modules + compiled JS.
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./package.json

EXPOSE 5000
CMD ["dist/server.js"]
