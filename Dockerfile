# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Variáveis que controlam o modo homologação (avaliado no build estático e no runtime)
ARG COOLIFY_URL
ARG COOLIFY_RESOURCE_UUID
ARG HOMOLOGACAO
ARG SITE_LANCADO
ENV COOLIFY_URL=${COOLIFY_URL} \
    COOLIFY_RESOURCE_UUID=${COOLIFY_RESOURCE_UUID} \
    HOMOLOGACAO=${HOMOLOGACAO} \
    SITE_LANCADO=${SITE_LANCADO}

RUN npm run build

FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME="0.0.0.0"

ARG COOLIFY_URL
ARG COOLIFY_RESOURCE_UUID
ARG HOMOLOGACAO
ARG SITE_LANCADO
ENV COOLIFY_URL=${COOLIFY_URL} \
    COOLIFY_RESOURCE_UUID=${COOLIFY_RESOURCE_UUID} \
    HOMOLOGACAO=${HOMOLOGACAO} \
    SITE_LANCADO=${SITE_LANCADO}

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/content ./content
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
RUN mkdir -p /app/.next/cache && chown -R nextjs:nodejs /app/.next

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:3000/api/health || exit 1

CMD ["node", "server.js"]
