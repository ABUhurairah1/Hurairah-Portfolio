# syntax=docker/dockerfile:1.7

# ---- Dependencies ----
FROM node:22-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci

# ---- Development (optional: docker compose --profile dev up) ----
FROM deps AS dev
ENV NODE_ENV=development
COPY docker/dev-entrypoint.sh /usr/local/bin/dev-entrypoint.sh
RUN chmod +x /usr/local/bin/dev-entrypoint.sh \
    && sha256sum /app/package.json /app/package-lock.json > /app/node_modules/.deps.sha256
COPY . .
EXPOSE 5173
ENTRYPOINT ["/usr/local/bin/dev-entrypoint.sh"]
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]

# ---- Production Build ----
FROM deps AS builder
ENV NODE_ENV=production

# Vite embeds VITE_* values at build time; pass via --build-arg rather than
# copying .env files into the image.
ARG VITE_SITE_URL=https://example.com
ARG VITE_CONTACT_ENDPOINT=
ENV VITE_SITE_URL=$VITE_SITE_URL
ENV VITE_CONTACT_ENDPOINT=$VITE_CONTACT_ENDPOINT

COPY . .
RUN npm run build

# ---- Hardened Unprivileged Production Runtime ----
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime
STOPSIGNAL SIGQUIT

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder --chown=nginx:nginx /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
