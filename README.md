# Loan Management API

This is a NestJS-based API built to manage loan records with specific access rules based on user roles. It handles authentication, data filtering, and restricted actions like deleting records.

## How to Set Up

Once you've cloned the repository, follow these steps to get everything running locally:

### 1. Install Dependencies
Run this command in the root folder to install all necessary packages:
```bash
npm install
```

### 2. Environment Setup
The project uses a few environment variables. You can create a `.env` file in the root directory:
```env
PORT=3000
JWT_SECRET=your_secret_key_here
```
*(If you don't create one, it will default to port 3000)*

### 3. Start the Project
```bash
npm run start
```

### 4. Build and Start in Production Mode
```bash
npm run build
npm run start:prod
```
The API will be live at `http://localhost:3000`.

---

## Available Routes

### Authentication
- `POST /login` - Sign in with email and password to get your JWT token.
- `POST /logout` - Invalidate your current session.

### Loans
- `GET /loans` - List all loans. 
    - *Note: Staff members won't see the "totalLoan" field, while Admins/SuperAdmins see everything.*
- `GET /loans?status=active|pending` - Filter the list by status.
- `GET /loans/:email/get` - Get loans associated with a specific user email.
- `GET /loans/expired` - Get all loans that have passed their maturity date.
- `DELETE /loan/:id/delete` - Remove a loan record. 
    - *Only accessible by the Super Admin.*

---

## Test Credentials

You can use these accounts to test the different role permissions:

| Name | Role | Email | Password |
| :--- | :--- | :--- | :--- |
| **Edwin John** | superAdmin | `edwinjohn@example.com` | `12345Pass` |
| **Jackson Page** | admin | `jp@example.com` | `1234567Pass` |
| **Larry Adam** | staff | `ladam@example.com` | `123456789Pass` |

## Running Tests
To run the unit tests for the auth and loan logic:
```bash
npm run test
```
