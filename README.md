# Multi-Container-Orchestration
## 📌 Project Overview.
This project demonstrates a fully containerized Microservices Architecture using Docker Compose. The application consists of a decoupled frontend and backend, supported by a high-speed caching layer (Redis) and a persistent relational database (MySQL), all managed through an Nginx Reverse Proxy.
## 🏗️ System Architecture.
The application is split into five distinct services:
1.Nginx (Gateway): Acts as a Reverse Proxy. It handles incoming traffic on Port 80 and routes requests to either the Frontend or the Backend API based on the URL path.
2.Frontend (Web): A static web server providing the User Interface.
3.Backend (Logic): A Node.js/Express API that processes business logic and communicates with the data tiers.
4.Redis (Cache): An in-memory data store used for real-time hit counting.
5.MySQL (Storage): A persistent database used for storing user-submitted information.

## 🚀 Getting Started
Prerequisites
-Docker Desktop installed and running.
-Terminal (PowerShell or Bash).

Installation & Deployment
1.Navigate to the project root directory.
2.Build and Start the containers:
Bash
-docker-compose up --build -d
Access the Application: Open your browser and go to http://localhost.

## 💻 API Documentation & Testing
-The backend API is exposed via the Nginx proxy at the /api/ prefix.

Endpoint             Method             Description
/api/status        GET            Returns system health and Redis hit count.
/api/save          POST           Saves a name string into the MySQL database.
/api/users         GET             Retrieves all saved names from the database.

## Manual Test Command
-To verify the API connection directly from the terminal:
Bash;
curl http://localhost/api/status

## 🛠️ Operational Commands 
Use these commands to manage and inspect the environment:
-View Logs: docker-compose logs -f backend 
-Check Status: docker-compose ps
-Access Database CLI: ```bash
-docker-compose exec database mysql -u root -prootpassword
-Shut Down: docker-compose down
