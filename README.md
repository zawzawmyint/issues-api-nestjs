# Issue Management API

A RESTful API backend for managing issues and tasks, built with Nest.js and Prisma.

## Overview

This repository contains the backend API for an issue management system, built with **Nest.js**, **Prisma ORM** and **PostgreSQL**. The API provides endpoints for user authentication, issue tracking, and task management. The API is designed to be scalable and maintainable, following REST principles and best practices.

## Key Features

- **User Management**: Authentication, authorization, and user roles

- **Issue Tracking**: Create, update, and manage issues with priorities and statuses

## Tech Stack

- **Runtime**: Node.js

- **Framework**: Nest.js

- **Database**: PostgreSQL with Prisma ORM

- **Authentication**: JWT (JSON Web Tokens)

- **Security**: bcrypt password hashing

- **Testing**: Jest

- **Development**: TypeScript, ESLint, Prettier

## Prerequisites

- Node.js (LTS version recommended)

- pnpm, yarn, or npm

- Database (PostgreSQL)

## Set up environment variables

DATABASE_URL="postgresql://username:password@localhost:5432/issue_db?schema=public"

PORT=3001

NODE_ENV=development

JWT_SECRET=your-jwt-secret-key

JWT_EXPIRATION_TIME=30d

### Installation

To set up the project locally, follow these steps:

1.  **Clone the repository**:

```bash
git  clone  https://github.com/zawzawmyint/issues-api-nestjs.git
cd  issues-api-nestjs
```

2.  **Install dependencies**:

```bash
npm  install
```

3.  **Start the development server**:

```bash
npm  run  start
```

Open [http://localhost:3001](http://localhost:3001) with your browser to see the result.

## Available Scripts

- `npm run start` - Start the production server

- `npm run dev` - Start the development server with hot reloading

- `npm run prisma:generate` - Generate Prisma client

- `npm run prisma:migrate` - Run database migrations

- `npm run prisma:studio` - Open Prisma Studio for database management

## API Endpoints

### Authentication

- `POST /api/users/register` - User registration

- `POST /api/users/login` - User login

### Issues

- `GET /api/issues` - Get all issues and search (authenticated)

- `GET /api/issues/:id` - Get a specific issue (authenticated)

- `POST /api/issues` - Create a new issue (authenticated)

- `PUT /api/issues/:id` - Update an issue (authenticated)

- `DELETE /api/issues/:id` - Delete an issue (authenticated)
