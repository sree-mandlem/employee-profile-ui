# Employee Profile UI

The Employee Profile UI is the frontend application for the Employee Profile HR system.
This exercise uses **React** + **TypeScript** to develop a single-page application, built with **Vite** and communicates with the backend Employee Profile API using **Axios**.

This UI project is developed separately from the backend (Spring Boot) service.

## Overview

The application provides different experiences based on user roles:
* Managers
  * View and edit full employee profiles (including sensitive fields hence seperate views).
  * Manage absence requests from employees.

* Co-workers
  * View public, non-sensitive profile information.
  * Leave feedback on coworker profiles.

* Employees
  * View their own profile data.
  * Submit absence requests for manager approval.

## Tech Stack

* React 18 – Component-based UI
* TypeScript – Type-safe development
* Vite – Fast development server & optimized build setup
* Axios – HTTP client for backend API communication
* React Router – Client-side routing
* CSS to style elements

## API Integration
* Uses **Axios** to call the Spring Boot backend API
* Stores and attaches the JWT token for secured endpoints
* Handles role-based UI rendering

# Getting Started
## Prerequisites
* Node.js 18+
* npm

Install Dependencies
```npm install```

Run in Development Mode
```npm run dev```

The application will be available at:
```
http://localhost:5173/
```
Vite supportw with default port at 5173

# Security
## Authentication

The UI communicates with a Spring Boot backend that uses JWT authentication. After successful login, the JWT is stored in **localStorage**(for simplicity, but for production cookies are better option).

Axios interceptors attach the token to outgoing requests. Protected routes check for valid authentication and roles. UI elements are conditionally rendered based on user.role.

## Proxy to overcome CORS for this exercise

For ease, this exercise utilizes Vite server proxy to change origin to the url where Employee Profile HR system runs. ```http://localhost:8080/```. This helps to overcome browser safeguard.

In the real system, the CORS configuration needs to be set up on the backend infrastruture to safely allow requests from the ui portal.

# Next?
* **Docker**ize the application
* Consistent and readable codebase with early detection of errors and bad patterns using **Linting**
* For better experience across contributors, alignment on **format**ting rules for React + TypeScript.
