FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN --mount=type=secret,id=build-ca,required=false \
    if [ -f /run/secrets/build-ca ]; then \
      NODE_EXTRA_CA_CERTS=/run/secrets/build-ca npm install; \
    else \
      npm install; \
    fi
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80