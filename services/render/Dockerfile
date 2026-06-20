FROM node:20-alpine AS build
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY services/render/package.json services/render/
RUN pnpm install --frozen-lockfile --filter @proposal-engine/render...
COPY tsconfig.base.json ./
COPY services/render services/render
RUN pnpm --filter @proposal-engine/render build

FROM gotenberg/gotenberg:8 AS gotenberg

FROM node:20-alpine
WORKDIR /app
COPY --from=build /app/services/render/dist ./dist
COPY --from=build /app/services/render/package.json ./
ENV GOTENBERG_URL=http://localhost:3000
EXPOSE 3002
CMD ["node", "dist/server.js"]
