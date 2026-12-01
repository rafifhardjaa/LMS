# syntax=docker/dockerfile:1
FROM oven/bun:1

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

# Copy application source
COPY . .

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

# Render provides PORT at runtime; Elysia binds to 0.0.0.0 by default.
CMD ["bun", "run", "src/index.ts"]
