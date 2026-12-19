# Creators.app – Creator Booking Platform

A React-based creator booking platform that allows creators to manage their profiles, availability, bookings, and upcoming calls through a dashboard.

## Project Overview

Creators.app provides a user-friendly interface for creators to manage their booking activities, configure their availability, and handle scheduled sessions.

This project was developed as a frontend-focused assignment using React.

## Features

### 1. Authentication
- Sign in and sign up interfaces.
- Email-based account registration.
- Password creation and validation.
- Existing-user login.
- Mobile number OTP verification interface.
- Forgot password and reset password screens.
- Profile completion for new users.
- Logout functionality.

### 2. Dashboard
- Shared dashboard layout.
- Sidebar navigation.
- Dashboard header with profile dropdown.
- Logout option.
- Navigation between dashboard sections.

### 3. Bookings Management
- View booking requests.
- Booking status: All, Pending, Confirmed, and Declined.
- Search and filter bookings.
- View booking details.
- Accept booking requests.
- Decline booking requests with a reason and optional message.
- Refund confirmation interface.

### 4. Upcoming Calls
- View scheduled calls.
- Display call date, time, and duration.
- Call availability based on scheduled time.
- Join Call becomes available 10 minutes before the scheduled time.
- Join Now state during the scheduled call.
- Completed call status.
- Set reminder notifications.
- Cancel individual bookings.
- Cancel all upcoming calls.

### 5. Availability & Pricing
- Configure weekly availability.
- Set available time slots.
- Manage unavailable dates.
- Configure booking rules.
- Manage collaboration preferences.
- Save availability settings.

### 6. Profile Management
- View and edit creator profile details.
- Update profile information.
- Upload and crop profile images.

### 7. Settings
- Notification preferences.
- Password settings interface.
- Language preferences.

## Tech Stack

- React.js
- JavaScript (ES6+)
- React Router DOM
- CSS3
- React Icons
- React Easy Crop
- Browser LocalStorage
- Vite

## Project Structure

```text
src/
├── Components/
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── DashboardLayout.jsx
│   └── UpcomingCalls.jsx
│
├── Pages/
│   ├── LandingPage.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── ProfileCompletion.jsx
│   ├── Bookings.jsx
│   ├── BookingsDashboard.jsx
│   ├── Availability.jsx
│   ├── Profile.jsx
│   └── Settings.jsx
│
├── App.jsx
└── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd creators-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

```text
http://localhost:5173/
```

## Application Flow

### New User Registration

1. Open the application.
2. Click Sign In.
3. Enter an unregistered email address.
4. Navigate to the Create Account screen.
5. Create and confirm a password.
6. Complete the profile details.
7. Navigate to the dashboard.

### Existing User Login

1. Open the application.
2. Enter a registered email address.
3. Enter the existing password.
4. Successfully log in.
5. Navigate directly to the dashboard without completing the profile again.

### Dashboard Flow

1. View the bookings dashboard.
2. Manage booking requests.
3. Accept or decline bookings.
4. Configure availability and pricing.
5. Manage creator profile and settings.
6. View and manage upcoming calls.
7. Log out using the profile dropdown.

## Important Implementation Notes

This is a frontend demonstration project.

- Authentication is simulated using browser LocalStorage.
- Passwords are stored locally for demonstration purposes and are not securely encrypted.
- OTP verification is a frontend simulation.
- Booking acceptance, cancellation, and refund confirmation are UI demonstrations.
- Video calling and social login are not connected to real services.
- No production backend or database is integrated.

For production use, authentication, booking management, payment processing, and user data should be connected to secure backend APIs.

## Future Enhancements

- Backend integration with Node.js and Express.
- Secure authentication using JWT.
- Database integration.
- Real OTP and email verification.
- Payment gateway integration.
- Real-time video calling.
- Persistent booking and availability management.

## Author

**Pradnya Bedse**

Frontend Development Assignment – Creators.app
