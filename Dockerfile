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

# Build examples:
# docker build --build-arg SERVICE=api-gateway -t payment-gateway-api .
# docker build --build-arg SERVICE=order-service -t payment-gateway-order .
# docker build --build-arg SERVICE=payment-service -t payment-gateway-payment .
# docker build --build-arg SERVICE=client -t payment-gateway-client .

# Run examples:
# docker run --rm -p 5000:5000 --env-file api-gateway/.env payment-gateway-api
# docker run --rm -p 3001:3001 --env-file order-service/.env payment-gateway-order
# docker run --rm -p 3002:3002 --env-file payment-service/.env payment-gateway-payment
# docker run --rm -p 5173:5173 --env-file client/.env payment-gateway-client
