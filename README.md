# Business Lead Management System

A full-stack web application for managing business leads, built with React.js, Node.js, Express, and MySQL.

## Features
- **User Authentication**: Secure Login and Registration with JWT.
- **Role-Based Access Control**:
  - **Admin**: Can view and manage all leads.
  - **User**: Can view and manage only their own leads.
- **Lead Management**:
  - Add, View, Edit, and Delete leads.
  - Status tracking (New, In Discussion, Closed).
  - Search and Filter capabilities.
- **Premium UI**: Modern, responsive design with glassmorphism effects and smooth transitions.

## Tech Stack
- **Frontend**: React.js, Vite, Axios, React Router, React Icons, Vanilla CSS (Premium Design).
- **Backend**: Node.js, Express.js, Sequelize ORM.
- **Database**: MySQL.

## Prerequisites
- Node.js installed.
- MySQL installed and running.

## Setup Instructions

### 1. Database Setup
Ensure MySQL is running. The application will automatically create the database `lead_manager_db` if it doesn't exist, provided the credentials in `.env` are correct.

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - Check `backend/.env`. Default credentials are:
     ```
     DB_USER=root
     DB_PASS=
     DB_NAME=lead_manager_db
     ```
   - Update `DB_PASS` if your MySQL root user has a password.
4. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`.

## Usage
1. Open `http://localhost:5173` in your browser.
2. Register a new account.
3. Login to access the Dashboard.
4. Add leads and manage them.
