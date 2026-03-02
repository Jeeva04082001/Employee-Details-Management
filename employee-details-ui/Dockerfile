# 1. Base image (LTS recommended)
FROM node:20

# 2. Create app directory inside container
WORKDIR /app

# 3. Copy package files first (cache optimization)
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy project files
COPY . .

# 6. Expose Vite port
EXPOSE 5173

# 7. Start the app
# CMD ["npm", "run", "dev"]

CMD ["npm", "run", "dev", "--", "--host"]