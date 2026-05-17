FROM node:24 AS builder

WORKDIR /client

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

FROM caddy:2-alpine

COPY --from=builder /client/dist /dist
COPY Caddyfile /etc/caddy/Caddyfile

EXPOSE 80 443
