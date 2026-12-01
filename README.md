# Student Accommodation Portal

## Overview

This branch contains the intentionally vulnerable implementation of the Student Accommodation Portal.
This branch intentionally contains security vulnerabilities for educational and testing purpose and should not be deployed in a production environment.

## Implemented Features

- User Registration
- User Login
- View Accommodation Rooms
- Book Rooms
- Submit Maintenance Requests

## Intentional Vulnerabilities
- SQL Injection
- Stored XSS
- Reflected XSS
- DOM-Based XSS
- Sensitive Data Exposure

## Installation

Install dependencies:

```bash
npm install
```

Run the application:

```bash
node app.js
```

The application will be available at:

```text
http://localhost:3000
```

## Main Routes

- Login: `/`
- Register: `/register`
- Rooms: `/rooms`
- Maintenance Request: `/maintenance`
- Maintenance Requests: `/requests`

## Demonstration Routes

- DOM XSS Demo: `/domxss`
- Reflected XSS Demo: `/search?q=test`

## Related Branches

- `main` – Base implementation
- `insecure` – Vulnerable implementation
- `secure` – Security mitigations applied
