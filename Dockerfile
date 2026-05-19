# Этап 1: Сборка
FROM node:20-alpine AS builder

WORKDIR /app

ENV NODE_OPTIONS="--max-old-space-size=4096"

# Копируем файлы зависимостей
COPY package*.json ./

# Устанавливаем зависимости (используем install вместо ci)
RUN npm install --legacy-peer-deps --no-audit --no-fund

# Копируем исходники
COPY . .

# Сборка приложения
RUN npm run build

# Этап 2: Production
FROM node:20-alpine

WORKDIR /app

# Устанавливаем curl для healthcheck
RUN apk add --no-cache curl

# Копируем сборку и зависимости
COPY --from=builder /app/.output ./.output
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/server/migrations ./server/migrations

# Открываем порт
EXPOSE 3000

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

# Запуск
CMD ["node", ".output/server/index.mjs"]
