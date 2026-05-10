# Parking Booking System

A simple fullstack parking booking system built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

This project allows users to:
- Book parking slots
- View booking records
- Store booking data permanently using MongoDB Atlas

---

# Features

- Modern responsive frontend
- Parking slot booking form
- Booking dashboard
- REST API integration
- MongoDB database connection
- Persistent data storage
- Fullstack architecture

---

# Technologies Used

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- MongoDB Atlas
- Mongoose

---

# Project Structure

```bash
PARKING BOOKING SYSTEM
│
├── config/
├── controllers/
├── models/
│   └── Booking.js
├── public/
│   ├── index.html
│   ├── booking.html
│   ├── dashboard.html
│   ├── booking.js
│   ├── dashboard.js
│   ├── script.js
│   └── style.css
├── routes/
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/azfarramdan-lang/Parking-Booking-System.git
```

---

## 2. Open Project

```bash
cd Parking-Booking-System
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Setup Environment Variables

Create `.env` file:

```env
MONGO_URI=your_mongodb_connection_string

PORT=3000
```

---

## 5. Run Server

```bash
npm start
```

---

# Usage

## Home Page

```text
http://localhost:3000
```

Main landing page for the system.

---

## Booking Page

```text
http://localhost:3000/booking.html
```

Users can:
- Enter name
- Enter plate number
- Select parking slot
- Select booking time

---

## Dashboard Page

```text
http://localhost:3000/dashboard.html
```

Displays all booking records stored in MongoDB.

---

# Database

This project uses MongoDB Atlas with Mongoose for database management.

Booking data is stored permanently and connected directly with the backend API.

---

# API Endpoints

## Create Booking

```http
POST /api/bookings
```

---

## Get All Bookings

```http
GET /api/bookings
```

---

# Future Improvements

- User authentication
- Booking cancellation
- Admin dashboard
- Slot availability system
- Payment integration

---

# Author

Developed by Azfar Ramdan.

## Deployment

I deploy in the vercel and you can access through this link:

```http
https://parking-booking-system-nu.vercel.app/
```

## Presentation Vid

I uploaded my presentation video in this gdrive

```http
https://drive.google.com/file/d/1vS73LM6gPmNnHJD_YV2yZ3dKZJbGkid2/view?usp=drive_link
```