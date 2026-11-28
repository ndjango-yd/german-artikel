# Build Stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci --ignore-scripts

COPY . .
RUN npm run build

# Production Stage (official non-root unprivileged Nginx image, runs as UID 101)
FROM nginxinc/nginx-unprivileged:alpine

# Copy built static assets from build stage (owned by nginx non-root user)
COPY --from=build --chown=101:101 /app/dist /usr/share/nginx/html

# Copy hardened Nginx template configuration (auto-substitutes $PORT at container start)
COPY --chown=101:101 nginx.conf /etc/nginx/templates/default.conf.template

# Ensure non-root runtime user
USER 101

# Default Cloud Run port
ENV PORT=8080
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
