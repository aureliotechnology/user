FROM node:20-alpine AS builder

RUN apk update && apk upgrade

WORKDIR /app

COPY package*.json ./
COPY tsconfig.json ./
COPY jest.config.js ./

RUN npm ci --legacy-peer-deps

COPY . .
RUN npm run build

# remove devDependencies para deixar node_modules apenas com deps de produção
RUN npm prune --production

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# copia apenas os artefatos de runtime já preparados no builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000

USER node

CMD ["node", "dist/main.js"]
