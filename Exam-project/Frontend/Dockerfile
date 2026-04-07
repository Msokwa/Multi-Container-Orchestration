# Use a tiny Nginx image to serve the static site
FROM nginx:alpine

# Copy your index.html into the Nginx public folder
COPY index.html /usr/share/nginx/html/index.html

# Expose port 80 (standard for web traffic)
EXPOSE 80