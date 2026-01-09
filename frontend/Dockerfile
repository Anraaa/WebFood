# Step 1: Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Step 2: Production stage (menggunakan Nginx)
FROM nginx:stable-alpine
# Sesuaikan 'dist' dengan folder output build kamu (Vite biasanya 'dist', CRA biasanya 'build')
COPY --from=build /app/dist /usr/share/nginx/html
# Copy config nginx jika perlu untuk menangani routing SPA
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]