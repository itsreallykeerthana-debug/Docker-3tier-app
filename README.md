# Dockerized Three-Tier Student Management System

## Project Overview
A three-tier web application for managing student records using Docker and Docker Compose.

## Architecture
1. **Frontend:** HTML, CSS, JavaScript, and Nginx
2. **Backend:** Node.js and Express.js
3. **Database:** MySQL 8.4

## Technologies Used
- Docker
- Docker Compose
- Node.js
- Express.js
- MySQL
- Nginx
- HTML, CSS, JavaScript

## Features
- Add student records
- View all students
- Update student details
- Delete student records
- Backend API integration with MySQL

## Project Architecture

Browser → Nginx Frontend → Node.js Backend → MySQL Database

## How to Run

1. Install Docker Desktop.
2. Clone this repository.
3. Create a root `.env` file with the required database password:

   `DB_PASSWORD=your_password`

4. Start the application:

   `docker compose up --build -d`

5. Open the application:

   `http://localhost:8080`

## Purpose
This project demonstrates containerization, multi-tier application architecture, database connectivity, and Docker Compose orchestration.
