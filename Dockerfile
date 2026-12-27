FROM node:22-bookworm-slim AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG EFARDA_SITE_URL=https://www.stage.efarda.ir
ENV NEXT_TELEMETRY_DISABLED=1 GITHUB_PAGES=true GITHUB_PAGES_BASE_PATH="" EFARDA_SITE_URL=${EFARDA_SITE_URL}
RUN npm run build && node deploy/csp.mjs > /site/script-hashes.map && chmod -R a+rX out

FROM nginx:stable-alpine
COPY --from=build /site/script-hashes.map /etc/nginx/script-hashes.map
COPY deploy/static.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/out/ /srv/site/
RUN nginx -t
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
