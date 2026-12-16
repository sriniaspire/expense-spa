# Build stage
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
COPY .npmrc .npmrc

RUN --mount=type=secret,id=npm_token,env=NODE_AUTH_TOKEN npm ci

COPY . .

RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]