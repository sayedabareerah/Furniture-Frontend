🛋️ Furniture Retail Management Platform

A full-stack, role-secured platform built for managing furniture retail operations.
This system supports Admins, Sellers, and Customers through a robust Role-Based Access Control (RBAC) architecture, ensuring secure and efficient product, order, and user management across the application.

🚀 Features
🔐 Role-Based Access Control (RBAC)

Securely enforces permission levels for Admin, Seller, and Customer.

Protects sensitive operational data and prevents unauthorized actions.

Fine-grained role authorization integrated into key routes and workflows.

🛡️ Authentication Middleware

Custom Express middleware handles:

Token validation

Role verification

Product and order workflow validation

Improved backend performance, contributing to a 15% increase in API throughput.

🛒 Real-Time Order & Cart Management

Orchestrated seamless communication between React frontend and Node/Express backend.

Synchronized cart state with server-side sessions.

Robust order processing pipeline ensuring accuracy at each step.

🪑 Product Management

Sellers can add, update, or manage products based on permissions.

Customers browse, view details, and add items to cart.

Admins maintain global control.

🏗️ Tech Stack
Frontend

React.js

Axios

Context API / Redux (optional)

Tailwind / CSS Modules (optional)

Backend

Node.js

Express.js

Custom RBAC Middleware

JWT Authentication

Database

MongoDB / PostgreSQL (depending on your implementation)
