# MediBook - Hospital Appointment System

MediBook is a full-stack hospital appointment management system built with React, Node.js, Express, and MySQL.

It allows patients to book and manage appointments, doctors to review and update appointments, and administrators to manage doctors, users, and hospital activity.

## Features

### Patient
- Register and log in securely
- View available doctors
- Book appointments
- View appointment history
- Update profile
- Change password

### Doctor
- Secure doctor dashboard
- View assigned appointments
- Update appointment status
- Manage patient appointments

### Admin
- Admin dashboard with statistics
- Add and manage doctors
- View recent appointments
- View recent doctors
- Manage appointment status
- Monitor hospital activity

## Tech Stack

### Frontend
- React
- Vite
- Bootstrap
- Custom CSS
- Axios
- React Router
- React Hot Toast

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcrypt
- REST API

### Database
- MySQL

## Project Structure

```text
hospital-appointment-system/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── package.json
└── README.md