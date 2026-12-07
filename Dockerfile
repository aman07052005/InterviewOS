FROM node:22-bookworm-slim AS frontend-build

WORKDIR /app/Frontend

COPY Frontend/package*.json ./
RUN npm ci

COPY Frontend/ ./
RUN npm run build

FROM node:22-bookworm-slim

ENV NODE_ENV=production

WORKDIR /app/Backend

COPY Backend/package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --chown=node:node Backend/ ./

COPY --from=frontend-build --chown=node:node /app/Frontend/dist /app/Frontend/dist

USER node

EXPOSE 3000

CMD ["npm", "start"]
