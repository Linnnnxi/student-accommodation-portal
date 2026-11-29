# Student Accommodation Portal

## Overview
This branch contains the secure implementation of the Student Accommodation Portal.

## Application Features
- User Registration
- User Login
- View Accommodation Rooms
- Book Rooms
- Submit Maintenance Requests

## Security Controls Implemented

## SQL Injection Protection
- Parameterised SQL queries are used to prevent SQL Injection attacks.

## Password Protection
- User passwords are hashed using bcrypt before being stored in the database.

## XSS Protection
- Stored XSS mitigated using sanitize-html.
- DOM-Based XSS mitigated by using textContent instead of innerHTML.
- Reflected XSS mitigated by sanitising user input before rendering.

## Session Management
- User authentication sessions are managed using express-session.

## Security Headers
- Helmet is used to add HTTP security headers and improve browser security.

## Logging and Monitoring
- Winston is used to record security-relevant events such as successful and failed login attempts.

## Installation
Install dependencies:
npm install

Required packages:
npm install bcrypt
npm install express-session
npm install helmet
npm install sanitize-html
npm install winston

## Running the Application
node app.js

Application URL:
http://localhost:3000

## Main Routes
- Login: /
- Register: /register
- Rooms: /rooms
- Maintenance Request: /maintenance
- Maintenance Requests: /requests
## Security Testing
The secure implementation was tested against:

- SQL Injection
- Stored XSS
- DOM-Based XSS
- Reflected XSS
- Sensitive Data Exposure
All attacks were successfully mitigated in this branch.
Related Branches

- main – Base implementation
- insecure – Vulnerable implementation
- secure – Security mitigations applied
