Smart Container Project
IoT-Based Smart Inventory Monitoring System

An IoT-powered inventory management system that tracks container weight in real time and automatically updates stock levels through a web dashboard.

This project combines hardware sensors + backend APIs + frontend dashboard to solve a common real-world problem: manual inventory tracking.

It is designed for environments where stock needs continuous monitoring such as smart kitchens, grocery stores, warehouses, and storage systems.

Project Idea

Manual inventory checking is slow and often inaccurate.

Many businesses and homes still rely on manually checking whether ingredients or stock are running low.

This project automates that process.

Using a weight sensor connected to a microcontroller, the system detects the quantity available in a container and sends live data to the web application.

The dashboard displays stock information and helps users track inventory efficiently.

Key Features
Real-Time Weight Tracking
Continuously monitors container weight
Updates stock instantly
Inventory Monitoring Dashboard
View current stock levels
Track available quantity visually
Low Stock Detection
Detects when quantity drops below threshold
Helps users refill on time
Authentication System
Secure login/signup
Backend API Integration
Stores and processes sensor data
Scalable System Design
Can support multiple containers
Tech Stack
Frontend
React.js
JavaScript
HTML
CSS
Backend
Node.js
Express.js
Database
MongoDB
Hardware / IoT
Load Cell / Weight Sensor
Microcontroller (ESP32 / Arduino)
Project Structure
Smart_Container_Project/
│
├── smart-container-backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── smart-container-frontend/
│
├── smart-inventory/
│
├── package.json
└── .gitignore
How It Works
Step 1 – Measure Weight

The weight sensor reads the container’s current quantity.

Step 2 – Send Data

Sensor data is sent to backend APIs.

Step 3 – Store Data

Backend stores readings in MongoDB.

Step 4 – Dashboard Update

Frontend fetches latest values.

Step 5 – Monitor Inventory

User tracks stock and sees low-stock alerts.

Setup & Installation
Clone Repository
git clone https://github.com/Mahak23-1999/Smart_Container_Project.git
cd Smart_Container_Project
Backend
cd smart-container-backend
npm install
npm start
Frontend
cd smart-container-frontend
npm install
npm start
Future Improvements
Push notifications
Mobile application
Barcode / QR integration
AI-based stock prediction
Multi-container analytics dashboard
Learning Outcomes

This project helped me strengthen:

IoT integration
Full-stack development
API design
Authentication
MongoDB data modeling
Real-world product thinking
