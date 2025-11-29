# Learn GraphQL - Product Management System

A full-stack GraphQL application with React frontend and Node.js backend, demonstrating CRUD operations with real-time filtering capabilities.

## 📋 Overview

This project showcases a complete product management system with:
- **Backend**: GraphQL API built with Node.js, Express, and Prisma ORM
- **Frontend**: React SPA with TypeScript and Vite
- **Database**: SQLite for simplicity and portability

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd learn-graphql
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

You need to run both servers in separate terminals:

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
```
- Server runs at: http://localhost:4000
- GraphQL API: http://localhost:4000/graphql
- GraphQL IDE (Ruru): http://localhost:4000

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm run dev
```
- Frontend runs at: http://localhost:3000

## 📚 Documentation

- [Backend Documentation](./backend/README.md) - API details, schema, and setup
- [Frontend Documentation](./frontend/README.md) - Component structure and architecture

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **GraphQL**: graphql, graphql-http
- **ORM**: Prisma
- **Database**: SQLite
- **Dev Tools**: tsx, nodemon

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS (custom, no framework)
- **HTTP Client**: Fetch API
