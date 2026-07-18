# syntax=docker/dockerfile:1

ARG NODE_VERSION=20-alpine
FROM node:${NODE_VERSION} AS builder

ARG SERVICE=api-gateway
WORKDIR /app

# Copy only the selected service manifest and install dependencies.
COPY ${SERVICE}/package*.json ./
RUN npm install

# Copy service source files and other local assets.
COPY ${SERVICE} ./

FROM node:${NODE_VERSION} AS runtime
ARG SERVICE=api-gateway
ENV SERVICE=${SERVICE}
ENV NODE_ENV=production

WORKDIR /app
COPY --from=builder /app /app

# Expose typical ports for each service.  Runtime port is configured via env.
EXPOSE 5000 3001 3002 5173

CMD ["sh", "-c", "if [ \"$SERVICE\" = \"client\" ]; then npm run dev -- --host; else npm start; fi"]

# This multi-stage Dockerfile is used by docker-compose.yml to build all services.
# To run the entire stack, use:
# docker-compose up --build
