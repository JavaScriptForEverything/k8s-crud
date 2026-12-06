# ---------- BASE ----------
FROM node:24-alpine AS base
WORKDIR /app
RUN chown node:node /app
USER node
COPY --chown=node:node package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# ---------- DEV ----------
FROM base AS dev
COPY --chown=node:node . .
EXPOSE 5173
CMD ["yarn", "dev", "--host", "0.0.0.0", "--port", "5173"]

# ---------- BUILD ----------
FROM base AS build
COPY --chown=node:node . .
RUN yarn build

# ---------- PROD ----------
FROM node:24-alpine AS prod
WORKDIR /app
RUN chown node:node /app
COPY --from=build --chown=node:node /app/package.json ./package.json
COPY --from=build --chown=node:node /app/vite.config.ts ./vite.config.ts
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
USER node
EXPOSE 5173
CMD ["yarn", "preview", "--host", "0.0.0.0", "--port", "5173"]
