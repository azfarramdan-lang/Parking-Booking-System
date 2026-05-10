# Parking Booking System

A modern web-based parking reservation system built using Node.js, Express.js, HTML, CSS, and JavaScript.

This project allows users to reserve parking spaces and manage bookings through a clean and responsive interface.

---

# Preview

The system includes:

- Modern landing page
- Parking reservation form
- Booking dashboard
- Real-time booking display
- Responsive dark-themed UI

---

# Features

- Reserve parking slots online
- View booking records instantly
- Simple dashboard interface
- Responsive frontend design
- REST API integration
- Lightweight and beginner-friendly project structure

---

# Technologies Used

## Frontend
- HTML5
- CSS3
- JavaScript

## Backend
- Node.js
- Express.js

## Additional Packages
- CORS

---

# Project Structure

```bash
Parking-Booking-System/
│
├── public/
│   ├── index.html
│   ├── booking.html
│   ├── dashboard.html
│   ├── style.css
│   ├── booking.js
│   └── dashboard.js
│
├── routes/
│   └── bookingRoutes.js
│
├── controllers/
│   └── bookingController.js
│
├── config/
│   └── database.js
│
├── server.js
├── package.json
└── README.md
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/azfarramdan-lang/Parking-Booking-System.git
```

---

## 2. Open Project Folder

```bash
cd Parking-Booking-System
```

---

## 3. Install Dependencies

```bash
npm install
```

---

# Running the Project

Start the server:

```bash
npm start
```

or

```bash
node server.js
```

---

# Access the Application

Open your browser and visit:

```bash
http://localhost:3000
```

---

# Application Pages

| Page | Description |
|---|---|
| Home | Landing page and navigation |
| Booking | Parking reservation form |
| Dashboard | Displays booking records |

---

# API Endpoints

## Create Booking

### Request

```http
POST /api/bookings
```

### Example Body

```json
{
  "name": "Ali",
  "plateNumber": "ABC1234",
  "slot": "A1",
  "time": "12:00"
}
```

---

## Get All Bookings

### Request

```http
GET /api/bookings
```

---

# User Interface

The frontend includes:

- Modern dark theme
- Responsive layout
- Interactive booking form
- Dashboard table
- Smooth UI styling

---

# Learning Objectives

This project helps beginners learn:

- REST API development
- Express.js basics
- Frontend and backend integration
- Fetch API usage
- Basic CRUD operations
- Project structure organization
- Responsive UI design

---

# Future Improvements

Possible upgrades for the system:

- Database integration (MongoDB/MySQL)
- Authentication system
- Admin dashboard
- Parking slot availability tracker
- Payment gateway integration
- Real-time updates using Socket.IO
- Booking edit/delete functionality

---

# Author

Developed by Azfar Ram

GitHub:
https://github.com/azfarramdan-lang

Project Repository:
https://github.com/azfarramdan-lang/Parking-Booking-System

---

# License

This project is developed for educational and learning purposes.

