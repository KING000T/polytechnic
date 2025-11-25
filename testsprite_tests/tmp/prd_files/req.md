# Smart Campus AI Web App – Requirements

## 1. Project Overview
The Smart Campus AI Web App aims to modernize Government Polytechnic Sundernagar by replacing fragmented, paper-based systems with a real-time, cloud-first platform. The system provides students, faculty, and administrators with centralized access to campus information and workflows.

## 2. Core Objectives
- Provide a single platform for campus services
- Reduce administrative workload by 70%
- Improve information access time from hours to seconds
- Prevent double-booking of facilities
- Increase transparency and tracking of grievances

## 3. Target Users
- Students (approx. 2,000)
- Faculty (80)
- Admin Staff (20)

Each user receives role-based access and dashboards.

## 4. Key Features
- Firebase Authentication (Email login)
- Student Dashboard
- Facility Booking System
- News & Events updates
- Interactive Campus Map
- Placement Hub
- Grievance Redressal System
- AI Chatbot Assistant

## 5. Technology Stack
- Frontend: React + TypeScript + TailwindCSS
- Backend: Firebase Cloud Functions (Node.js)
- Database: Firebase Realtime Database
- Storage: Firebase Storage

## 6. Architecture
- Serverless three-tier model
- Real-time synchronization using Firebase WebSockets
- Role-based access using Firebase security rules

## 7. Booking System Requirements
- Students can view available slots
- Admin must approve bookings
- System must prevent double-bookings using transactions
- Email confirmation upon approval

## 8. Chatbot Requirements
- Handles common campus queries
- Uses Dialogflow with Firebase integration
- Provides facility availability and directions

## 9. Non-Functional Requirements
- Scalability for 2,000+ users
- Average response time < 250 ms

- Secure access enforcement
- Real-time updates within 100 ms

## 10. Future Enhancements
- IoT integration (smart locks & occupancy sensors)
- LLM-based chatbot
- Automated timetable generation

