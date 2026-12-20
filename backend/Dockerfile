FROM oven/bun:1.3.5

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --ignore-scripts

COPY src ./src
COPY tsconfig.json drizzle.config.ts docker-dev.sh ./

EXPOSE 3333 9229
CMD ["sh", "./docker-dev.sh"]
