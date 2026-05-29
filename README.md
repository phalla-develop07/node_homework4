# User Management REST API

A clean, simple Node.js REST API with Express.js, TypeORM, and MongoDB.

## Architecture

**Clean Architecture with OOP Principles**

```
Routes → Controllers → Services → Repositories → Database
```

Each layer has a single responsibility:
- **Routes**: HTTP endpoint definitions  
- **Controllers**: Request/response handling
- **Services**: Business logic and validation
- **Repositories**: Database operations (TypeORM)
- **Models**: Data validation
- **Entities**: Database schema

## Project Structure

```
src/
├── server.js              # Express app & database startup
├── config/data-source.js  # TypeORM/MongoDB config
├── controllers/
│   ├── BaseController.js  # Base response methods
│   └── UserController.js  # User request handlers
├── entities/User.js       # User database schema
├── models/
│   ├── BaseModel.js       # Base validation
│   └── UserModel.js       # User validation
├── repositories/
│   └── UserRepository.js  # Database operations
├── routes/UserRoute.js    # User endpoints
└── services/UserService.js # User business logic
```

## Setup

### Install Dependencies
```bash
npm install
```

### Environment Variables
Create `.env` file:
```
PORT=3000
NODE_ENV=development
MONGO_HOST=localhost
MONGO_PORT=27017
MONGO_DATABASE=user_db
```

### Run Server
```bash
npm run dev        # Development mode (auto-reload)
npm start          # Production mode
```

Server runs on `http://localhost:3000`

## API Endpoints

### Health Check
```bash
GET /health
```

### Users

**Get all users**
```bash
GET /users
```

**Get user by ID**
```bash
GET /users/:id
```

**Create user**
```bash
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

**Update user**
```bash
PUT /users/:id
Content-Type: application/json

{
  "name": "Jane Doe",
  "age": 25
}
```

**Delete user**
```bash
DELETE /users/:id
```

## Response Format

**Success (200, 201)**
```json
{
  "success": true,
  "message": "Users retrieved",
  "data": [...]
}
```

**Error (400, 404, 500)**
```json
{
  "success": false,
  "message": "Error message"
}
```

## Examples with cURL

Create a user:
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","age":30}'
```

Get all users:
```bash
curl http://localhost:3000/users
```

Update a user:
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'
```

Delete a user:
```bash
curl -X DELETE http://localhost:3000/users/1
```

## Validation

User data validation:
- **Name**: Required, non-empty string
- **Email**: Required, valid format, unique
- **Age**: Optional, must be 0-150 if provided

## Key Features

✅ Clean Architecture - Clear separation of concerns  
✅ OOP Principles - Class-based with inheritance  
✅ TypeORM Integration - Real database operations  
✅ MongoDB Support - Document-based storage  
✅ Error Handling - Proper HTTP status codes  
✅ Input Validation - Before processing  
✅ Simple & Readable - Easy to understand  

## HTTP Status Codes

- `200` OK - Success
- `201` Created - Resource created
- `400` Bad Request - Invalid input
- `404` Not Found - Resource not found
- `500` Internal Server Error

## License

ISC

```
src/
├── server.js                 # Main server entry point
├── config/
│   └── data-source.js       # MongoDB connection configuration
├── controllers/
│   ├── BaseController.js    # Base class for standardized HTTP responses
│   └── UserController.js    # User management request handlers
├── entities/
│   └── User.js              # User database entity schema
├── models/
│   ├── BaseModel.js         # Base data model with timestamps
│   └── UserModel.js         # User data model with validation
├── repositories/
│   └── UserRepository.js    # Data persistence layer
├── routes/
│   └── UserRoute.js         # API route definitions
└── services/
    └── UserService.js       # Business logic and validation
```
