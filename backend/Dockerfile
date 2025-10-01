FROM node:18-alpine

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./
COPY tsconfig.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Create dist directory and build
RUN npm run build

EXPOSE 3000

# Use npm start instead of java jar
CMD ["npm", "start"]