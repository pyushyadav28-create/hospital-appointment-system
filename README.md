# MediBook – Hospital Appointment Management System

MediBook is a full-stack hospital appointment management system designed to provide a simple and efficient platform for patients, doctors, and administrators.

The application allows patients to view doctors, select departments, manage appointments, and access their dashboard. Doctors can manage their information and appointments, while administrators can manage doctors, departments, and users.

---

## 🚀 Features

### 👤 Patient Features

- Patient registration and login
- Secure authentication
- Patient dashboard
- Browse available doctors
- Filter doctors by department
- View doctor information
- Book appointments
- Manage appointments
- Date of birth management
- Secure logout

### 👨‍⚕️ Doctor Features

- Doctor authentication
- Doctor dashboard
- Manage doctor information
- View appointments
- Department and speciality management

### 🛠️ Admin Features

- Administrator authentication
- Manage doctors
- Manage departments
- View registered users
- Manage hospital data
- Administrative dashboard

---

## 🧑‍💻 Technologies Used

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- React DatePicker

### Backend

- Node.js
- Express.js
- REST API
- JWT Authentication
- bcrypt.js
- CORS
- dotenv

### Database

- MySQL
- mysql2

### Development Tools

- Visual Studio Code
- Git
- GitHub
- npm
- Vite

---

## 🏗️ System Architecture

MediBook follows a client-server architecture.


React Frontend
      │
      │ HTTP Requests
      ▼
Express.js / Node.js API
      │
      │ SQL Queries
      ▼
MySQL Database


🔐 Authentication
MediBook uses JSON Web Tokens (JWT) for authentication.
The authentication process works as follows:
User Login
    ↓
Backend validates credentials
    ↓
Password verified using bcrypt
    ↓
JWT token generated
    ↓
Token stored by the frontend
    ↓
Authenticated requests sent to API

📂 Project Structure
MediBook/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md

🗄️ Database

The application uses MySQL as its relational database.
The database stores information such as:
Users
Patients
Doctors
Departments
Appointments
Authentication information

📱 Responsive Design

The application is designed to work across different screen sizes, including:
Desktop
Laptop
Tablet
Mobile
Bootstrap and responsive CSS techniques are used to improve the user experience across devices.


🔒 Security

Security considerations implemented in the project include:
Password hashing with bcrypt
JWT-based authentication
Protected API routes
Environment variables for sensitive configuration
CORS configuration
Server-side authentication validation

🎯 Project Objectives

The main objectives of MediBook were to:
Develop a complete full-stack web application
Understand frontend and backend integration
Design and work with a relational database
Implement user authentication
Develop REST APIs
Implement role-based functionality
Build responsive user interfaces
Gain practical experience with React and Node.js

📚 What I Learned

Through this project, I developed practical experience with:
React component development
React state management
REST API development
Express.js
Node.js
MySQL database integration
SQL queries
JWT authentication
Password hashing
CRUD operations
Git and GitHub
Debugging full-stack applications
Frontend-backend communication

🔮 Future Improvements

Possible future improvements include:
Email appointment notifications
Doctor availability scheduling
Appointment cancellation and rescheduling
Online payment integration
Medical records management
Admin analytics dashboard
Appointment reminders
Improved validation and error handling
Cloud database deployment

👨‍💻 Developer
Pyush Yadav
BSc Computer Science
Aston University, Birmingham, UK
Connect with me
LinkedIn: https://www.linkedin.com/in/pyush-yadav-069b35300/
GitHub: https://github.com/pyushyadav28-create
