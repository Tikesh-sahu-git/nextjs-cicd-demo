# Stage 1: Dependencies
# This stage installs all dependencies, including dev dependencies, which are needed for building the Next.js app.
FROM node:24-alpine AS deps

WORKDIR /app

# Enable pnpm via corepack
RUN corepack enable

# Copy dependency files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile


# Stage 2: Build
FROM node:24-alpine AS builder

WORKDIR /app

RUN corepack enable

# Copy deps
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY package.json ./

# Copy source
COPY . .

# Build app
RUN pnpm build


# ===============================
# Stage 3: Runner
# ===============================
FROM node:24-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

RUN corepack enable

# Copy only production files
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/next.config.* ./

EXPOSE 3000

CMD ["pnpm", "start"]
