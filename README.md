# Student Accommodation Portal

## Overview

The Student Accommodation Portal is a web application developed using Node.js, Express.js and SQLite3. The application allows students to register accounts, log in, view accommodation rooms, book rooms and submit maintenance requests. This project was developed as part of a secure application programming module, showcasing vulnerable and secure coding practices.


# Repository Structure
## Main Branch
Contains the baseline application, overall project documentation, configuration instruction and links to the secure and insecure implementations.
## Insecure Branch
Contains intentionally introduced vulnerabilities for educational purposes:
- SQL Injection
- Stored XSS
- DOM-Based XSS
- Reflected XSS
- Sensitive Data Exposure
## Secure Branch
Contains mitigations and security controls:

- Parameterised Queries
- bcrypt Password Hashing
- Session Management
- Security Headers (Helmet)
- Input Sanitisation
- Logging and Monitoring


# Technologies Used

- Node.js
- Express.js
- SQLite3
- bcrypt
- express-session
- sanitize-html
- helmet
- winston

# Installation
Install dependencies:
npm install

# Running the Project
Switch to the appropriate branch:
git checkout secure
or
git checkout insecure
Then run:
node app.js
The application runs on:
http://localhost:3000
# Project Planning
The project uses:

- GitHub Issues
- GitHub Projects
- Git Branching Strategy
- Secure and Insecure Development Branches
