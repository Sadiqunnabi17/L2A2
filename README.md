# EventHive – Event Management and Booking API

EventHive is a RESTful backend API for an event management and ticket booking platform. It allows organizers to create and manage events, while attendees can browse events, book tickets, view their bookings, and cancel bookings.

## Features

- User registration and login
- JWT-based authentication
- Role-based access control (Attendee and Organizer)
- Event creation, listing, searching, updating, and deletion
- Event ownership verification
- Ticket booking with seat availability validation
- Booking history for authenticated users
- Booking cancellation with automatic seat restoration
- Input validation using Zod
- Password hashing using bcrypt
- PostgreSQL transactions for booking operations
- Centralized error handling

## Technology Stack

- Node.js
- TypeScript
- Express.js 5
- PostgreSQL
- node-postgres (`pg`)
- JSON Web Token (JWT)
- bcrypt
- Zod

## Project Structure

The project follows a feature-based, layered architecture. Each feature module separates routes, controllers, services, repositories, and validation.

```text
Assignment2/
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── role.middleware.ts
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.repository.ts
│   │   │   ├── auth.route.ts
│   │   │   ├── auth.service.ts
│   │   │   └── auth.validation.ts
│   │   ├── events/
│   │   │   ├── event.controller.ts
│   │   │   ├── event.repository.ts
│   │   │   ├── event.route.ts
│   │   │   ├── event.service.ts
│   │   │   └── event.validation.ts
│   │   └── bookings/
│   │       ├── booking.controller.ts
│   │       ├── booking.repository.ts
│   │       ├── booking.route.ts
│   │       ├── booking.service.ts
│   │       └── booking.validation.ts
│   ├── types/
│   │   └── express.d.ts
│   ├── utils/
│   │   └── AppError.ts
│   ├── app.ts
│   └── server.ts
├── practice/
│   └── database/
│       └── db-test.ts
├── schema.sql
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sadiqunnabi17/L2A2
cd Assignment2
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root. Use `.env.example` as a reference.

Required environment variables:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Use your own PostgreSQL connection details and a secure JWT secret. Never commit the actual `.env` file or expose database credentials.

### 4. Set up the database

Create a PostgreSQL database named `eventhive`, then run:

```bash
psql -U postgres -d eventhive -f schema.sql
```

The `schema.sql` file contains the database tables, constraints, relationships, and timestamp triggers.

### 5. Run the development server

```bash
npm run dev
```

The server runs at:

```text
http://localhost:5000
```

### 6. Build and run for production

Compile the TypeScript application:

```bash
npm run build
```

Start the compiled application:

```bash
npm start
```

## Core Test Commands

Run these commands from the project root.

| Purpose                      | Command                                                             |
| ---------------------------- | ------------------------------------------------------------------- |
| Start development server     | `npm run dev`                                                       |
| Build TypeScript application | `npm run build`                                                     |
| Start production application | `npm start`                                                         |
| Test database connection     | `npx tsx practice/database/db-test.ts`                              |
| Check server health          | `Invoke-RestMethod -Uri "http://localhost:5000/health" -Method GET` |

For detailed API and database test commands, examples, and expected results, see [TEST-LOG.txt](./TEST-LOG.txt).

**Note:** Run `npm run build` before `npm start`. The development server must be running before you perform the health check or API tests.

## API Documentation

### Base URL

```text
http://localhost:5000/api/v1
```

For deployment, replace the local host with the live server URL.

### Authentication APIs

| Method | Endpoint              | Access | Description             |
| ------ | --------------------- | ------ | ----------------------- |
| POST   | `/api/v1/auth/signup` | Public | Register a new user     |
| POST   | `/api/v1/auth/login`  | Public | Login and receive a JWT |

### Event APIs

| Method | Endpoint             | Access      | Description                              |
| ------ | -------------------- | ----------- | ---------------------------------------- |
| POST   | `/api/v1/events`     | Organizer   | Create an event                          |
| GET    | `/api/v1/events`     | Public      | Retrieve all events; supports search     |
| GET    | `/api/v1/events/:id` | Public      | Retrieve an event with organizer details |
| PATCH  | `/api/v1/events/:id` | Event owner | Update an event                          |
| DELETE | `/api/v1/events/:id` | Event owner | Delete an event                          |

### Booking APIs

| Method | Endpoint                      | Access        | Description                  |
| ------ | ----------------------------- | ------------- | ---------------------------- |
| POST   | `/api/v1/bookings`            | Authenticated | Book event tickets           |
| GET    | `/api/v1/bookings`            | Authenticated | Retrieve the user's bookings |
| PATCH  | `/api/v1/bookings/:id/cancel` | Booking owner | Cancel a booking             |

## Request Examples

### 1. Register a user

`POST /api/v1/auth/signup`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "attendee"
}
```

Available roles are `attendee` and `organizer`. If the role is omitted, it defaults to `attendee`.

### 2. Login

`POST /api/v1/auth/login`

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

A successful login returns a JWT token and user information.

### 3. Create an event

`POST /api/v1/events`

Organizer authentication is required.

```json
{
  "title": "Technology Conference",
  "description": "A conference about modern technology.",
  "category": "Technology",
  "date": "2027-01-15T10:00:00.000Z",
  "location": "Sylhet, Bangladesh",
  "total_seats": 100,
  "price": 500
}
```

### 4. Search events

`GET /api/v1/events?search=technology`

Search supports matching event titles and descriptions.

### 5. Book tickets

`POST /api/v1/bookings`

Authentication is required.

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

### 6. Cancel a booking

`PATCH /api/v1/bookings/1/cancel`

Authentication is required. Users can cancel only their own bookings.

## Authentication

Protected endpoints require a JWT token in the Authorization header.

```text
Authorization: Bearer <JWT_TOKEN>
```

The API also accepts a raw JWT token in the Authorization header.

The JWT payload contains the authenticated user's ID and role. Role-based middleware restricts access to authorized users.

## Business Rules

- Only organizers can create events.
- Organizers can update or delete only their own events.
- Organizers cannot book their own events.
- Users cannot book more tickets than the available seats.
- Users can view only their own booking history.
- Users can cancel only their own bookings.
- Cancelling a confirmed booking restores the corresponding event seats.
- Events with confirmed bookings cannot be deleted.
- Booking and cancellation operations use database transactions to maintain seat availability and booking consistency.

## Database

The application uses PostgreSQL with three main tables:

- `users`
- `events`
- `bookings`

Database constraints, foreign keys, and timestamp triggers are defined in `schema.sql`.

## Response Format

Successful responses use a consistent JSON structure:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

Error responses use the following structure:

```json
{
  "success": false,
  "message": "Error message"
}
```

Validation errors may also include field-specific error details.

## Deployment

**Live API URL:**  
https://l2a2.onrender.com

**GitHub Repository:**  
https://github.com/Sadiqunnabi17/L2A2

## Interview Video

The assignment interview videos will be available at the following links:

- **Video 1:** <GOOGLE_DRIVE_OR_UNLISTED_YOUTUBE_LINK>
- **Video 2:** <GOOGLE_DRIVE_OR_UNLISTED_YOUTUBE_LINK>

## License

This project was developed as part of Programming Hero Level 2, Assignment 2.
