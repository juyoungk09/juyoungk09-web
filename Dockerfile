# 포트폴리오 사이트: 빌드한 정적 파일을 Caddy로 서빙합니다.
# 두 베이스 이미지 모두 멀티 아키텍처라 Rock 5T(arm64)에서 그대로 빌드됩니다.

# 1) 빌드
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack install
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# 2) 서빙
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
EXPOSE 8080
