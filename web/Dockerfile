# syntax=docker/dockerfile:1

# ---- base: pinned Node + pnpm -------------------------------------------------
FROM node:22-bookworm-slim AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN npm install -g pnpm@9.12.0
WORKDIR /app

# ---- builder: install all deps and build the app -----------------------------
# This stage is also reused (target: builder) by the one-shot `migrate` service,
# since it has drizzle-kit, drizzle.config.ts and the drizzle/ SQL migrations.
FROM base AS builder
COPY package.json pnpm-lock.yaml .npmrc ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir /pnpm/store
COPY . .
RUN pnpm build

# ---- runtime: minimal image that runs the bundled Nitro server ---------------
# The Nitro `node-server` output is a self-contained, pure-JS bundle, so the
# runtime image needs no node_modules.
FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0
COPY --from=builder /app/.output ./.output
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
