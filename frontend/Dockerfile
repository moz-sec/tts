FROM node:22.16.0-slim AS build

WORKDIR /app
COPY . .

RUN npm ci

RUN npm run build

FROM nginx:stable-alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf
