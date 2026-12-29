# Build from the repository root: the API needs the shared workspace package.
FROM node:24-alpine
# Prisma's migration engine needs OpenSSL.
RUN apk add --no-cache openssl && npm install --global pnpm@12.29.0
WORKDIR /repo

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./
COPY packages/shared packages/shared
COPY apps/backend apps/backend
# Build caches: they speed up rebuilds without growing the image.
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
  --mount=type=cache,id=pnpm-cache,target=/root/.cache \
  pnpm install --frozen-lockfile --store-dir /pnpm/store --filter "@task-manager/backend..." \
  && pnpm --filter "@task-manager/backend..." build

WORKDIR /repo/apps/backend
USER node
# Applies new migrations and adds the example data to an empty database before starting.
CMD ["sh", "-c", "node_modules/.bin/prisma migrate deploy && node_modules/.bin/tsx prisma/seed.ts --if-empty && exec node dist/main.js"]
