FROM node:22.22.3-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund --fetch-retries=5 --fetch-timeout=300000

COPY . .
RUN npm run build -- --configuration production

FROM nginx:1.28-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/study-client/browser/ /usr/share/nginx/html/
COPY docker/runtime-config.sh /docker-entrypoint.d/40-study-runtime-config.sh

RUN chmod 0555 /docker-entrypoint.d/40-study-runtime-config.sh \
    && nginx -t

ENV STUDY_API_BASE_URL=/api/v1

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1/health/live || exit 1
