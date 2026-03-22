# 💰 Bank Transaction System (Backend)

A secure and scalable backend system that simulates real-world banking transactions using Node.js, Express, and MongoDB.

---

## 🚀 Features

- User Registration & Login (Authentication)
- JWT-based Authentication & Authorization
- Secure Password Hashing
- Account Management System
- Money Transfer Between Accounts
- Double Entry Ledger System
- Idempotent Transactions (prevents duplicates)
- Transaction Lifecycle Management (PENDING → COMPLETED)
- MongoDB Transactions (Atomic Operations)
- Email Notifications for Transactions
- Logout with Token Blacklisting
- Protected Routes using Middleware

---

## 🏗️ Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (JSON Web Token)
- Nodemailer (Email Service)
- Crypto (Password Hashing)

---


---

## 🔐 Authentication Flow

1. User registers → password is hashed  
2. JWT token is generated  
3. Token is stored in cookies  
4. Protected routes verify token using middleware  
5. Logout → token is blacklisted  

---

## 💸 Transaction Flow (Core Logic)

1. Validate request  
2. Validate idempotency key  
3. Check account status  
4. Derive balance from ledger  
5. Create transaction (PENDING)  
6. Debit sender account  
7. Credit receiver account  
8. Mark transaction COMPLETED  
9. Commit DB transaction  
10. Send email notification  

---


