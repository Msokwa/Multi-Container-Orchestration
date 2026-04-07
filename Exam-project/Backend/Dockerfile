# Use Node.js version 18
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of your backend code (server.js)
COPY . .

# The backend runs on 8080 (as defined in our server.js)
EXPOSE 8080

# Start the application
CMD ["npm", "start"]