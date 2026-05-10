# Parking Booking System

A simple web-based Parking Booking System that allows users to book parking slots online.  
This project is developed using Node.js, Express.js, HTML, CSS, and JavaScript.

---

# Features

- View available parking slots
- Book parking spaces
- Display booking details
- Store vehicle plate number
- Real-time slot status updates
- Simple and responsive user interface

---

# Technologies Used

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

---

# Project Structure

```bash
Parking-Booking-System/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
└── README.md
```

---

# Installation

## 1. Clone the Repository

```bash
git clone https://github.com/azfarramdan-lang/Parking-Booking-System.git
```

## 2. Open Project Folder

```bash
cd Parking-Booking-System
```

## 3. Install Dependencies

```bash
npm install
```

---

# Running the Project

Start the server using:

```bash
node server.js
```

or

```bash
npm start
```

Server will run at:

```bash
http://localhost:3000
```

Open your browser and visit the URL above.

---

# How the System Works

1. User opens the parking booking website
2. Available parking slots are displayed
3. User enters:
   - Name
   - Vehicle plate number
   - Parking slot
   - Booking time
4. User clicks the booking button
5. Booking data is stored and displayed

---

# Example Booking Information

| Field | Example |
|---|---|
| Name | Ali |
| Plate Number | DEX1234 |
| Slot | A1 |
| Time | 2:00 PM |

---

# API Example

## Book Parking Slot

### Request

```http
POST /api/bookings
```

### Example JSON Body

```json
{
  "name": "Ali",
  "plateNumber": "DEX1234",
  "slot": "A1",
  "time": "2:00 PM"
}
```

---

# Future Improvements

- Database integration (MongoDB/MySQL)
- User login system
- Admin dashboard
- Payment integration
- Booking history
- Real-time parking availability
- Mobile responsive improvements

---

# Learning Objectives

This project helps beginners understand:

- REST API basics
- Express.js server setup
- Frontend and backend connection
- Handling form data
- JavaScript fetch API
- Basic parking management system workflow

---

# Author

Developed by Azfar Ram

GitHub:
https://github.com/azfarramdan-lang

---

# License

This project is for educational purposes only.

