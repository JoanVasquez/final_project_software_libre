FROM node:18-alpine

WORKDIR /app

# Copy ALL files from the frontend directory
COPY . .

# Install dependencies
RUN npm install

# Build the application
RUN npm run build

# Expose port
EXPOSE 3000

# Start the application (for production)
CMD ["npm", "preview"]