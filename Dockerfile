# Builds one app of the monorepo: --build-arg APP=pokemon or APP=berries

FROM node:24-alpine AS base
ENV NEXT_TELEMETRY_DISABLED=1 TURBO_TELEMETRY_DISABLED=1 COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable
WORKDIR /app

FROM base AS prepare
ARG APP
ARG TURBO_VERSION=2.11.14
COPY . .
RUN pnpm dlx turbo@${TURBO_VERSION} prune ${APP} --docker

FROM base AS builder
ARG APP
COPY --from=prepare /app/out/json/ .
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    --mount=type=cache,id=pnpm-cache,target=/root/.cache/pnpm \
    pnpm install --frozen-lockfile
COPY --from=prepare /app/out/full/ .
# Next.js resolves rewrites at build time, so changing BERRIES_URL needs a rebuild.
ARG BERRIES_URL=http://berries:3001
ENV BERRIES_URL=${BERRIES_URL}
RUN pnpm turbo run build --filter=${APP}

FROM node:24-alpine AS runner
ARG APP
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
WORKDIR /app
COPY --from=builder --chown=node:node /app/apps/${APP}/.next/standalone ./
COPY --from=builder --chown=node:node /app/apps/${APP}/.next/static ./apps/${APP}/.next/static
WORKDIR /app/apps/${APP}
# A new named volume inherits this folder's owner, which lets the non-root user write to it.
RUN mkdir -p data && chown node:node data
USER node
EXPOSE ${PORT}
CMD ["node", "server.js"]
