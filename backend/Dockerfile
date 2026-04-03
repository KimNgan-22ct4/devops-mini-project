# Chọn Node 20
FROM node:22

# Thư mục làm việc
WORKDIR /app

# Copy package.json và package-lock.json
COPY package*.json ./

# Cài dependencies
RUN npm install

# Copy toàn bộ code backend
COPY . .

# Expose port (theo .env)
EXPOSE 5050

# Chạy server
CMD ["node", "server.js"]
