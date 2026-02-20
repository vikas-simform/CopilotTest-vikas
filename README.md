# Task Management REST API

A simple Task Management REST API built with Node.js, Express, and TypeScript using in-memory storage.

## Features

- Create, read, update, and delete tasks
- Task prioritization with validation rules
- Automatic sorting by due date
- Restriction on editing completed tasks
- Advanced input validation and sanitization
- Request logging middleware
- In-memory storage (data resets on server restart)
- TypeScript support
- RESTful API design
- Input validation and error handling

## Project Structure

```
src/
├── app.ts                 # Express app configuration
├── server.ts             # Server entry point  
├── models/
│   └── task.model.ts     # Task interface and types
├── store/
│   └── taskStore.ts      # In-memory task storage
├── controllers/
│   ├── task.controller.ts # Task CRUD operations
│   └── health.controller.ts
├── routes/
│   ├── task.routes.ts    # Task API routes
│   └── health.routes.ts
└── middleware/
    └── errorHandler.ts   # Error handling middleware
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production

```bash
npm run build
npm start
```

## API Endpoints

Base URL: `http://localhost:3000/api`

### 1. Create Task

**POST** `/api/tasks`

Create a new task.

**Request Body:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation",
  "priority": "high",
  "dueDate": "2026-02-25T00:00:00.000Z"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "task_1",
    "title": "Complete project documentation",
    "description": "Write comprehensive API documentation",
    "completed": false,
    "priority": "high",
    "dueDate": "2026-02-25T00:00:00.000Z",
    "createdAt": "2026-02-20T10:30:00.000Z"
  }
}
```

**Error (400 Bad Request) - High Priority Validation:**
```json
{
  "message": "Validation failed",
  "errors": [
    "High priority tasks must have a due date within 7 days"
  ]
}
```

### 2. Get All Tasks

**GET** `/api/tasks` 

Retrieve all tasks sorted by due date in ascending order. Tasks without due dates appear at the end.

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "task_2", 
      "title": "Urgent bug fix",
      "description": "Fix critical authentication bug",
      "completed": false,
      "priority": "high",
      "dueDate": "2026-02-21T10:00:00.000Z",
      "createdAt": "2026-02-20T11:00:00.000Z"
    },
    {
      "id": "task_1",
      "title": "Complete project documentation",
      "description": "Write comprehensive API documentation",
      "completed": false,
      "priority": "medium",
      "dueDate": "2026-02-25T00:00:00.000Z",
      "createdAt": "2026-02-20T10:30:00.000Z"
    },
    {
      "id": "task_3",
      "title": "Code review",
      "description": "Review pull request #123",
      "completed": false,
      "priority": "low",
      "createdAt": "2026-02-20T12:00:00.000Z"
    }
  ]
}
```

### 3. Get Task by ID

**GET** `/api/tasks/:id`

Retrieve a specific task by its ID.

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "task_1",
    "title": "Complete project documentation",
    "description": "Write comprehensive API documentation", 
    "completed": false,
    "createdAt": "2026-02-20T10:30:00.000Z"
  }
}
```

**Error (404 Not Found):**
```json
{
  "error": {
    "message": "Task not found",
    "statusCode": 404
  }
}
```

### 4. Update Task

**PUT** `/api/tasks/:id`

Update an existing task. All fields are optional. **Note: Completed tasks cannot be modified.**

**Request Body:**
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "priority": "medium",
  "completed": true  
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "task_1",
    "title": "Updated task title",
    "description": "Updated description", 
    "completed": true,
    "priority": "medium",
    "createdAt": "2026-02-20T10:30:00.000Z"
  }
}
```

**Error (400 Bad Request) - Completed Task:**
```json
{
  "error": {
    "message": "Completed tasks cannot be modified",
    "statusCode": 400
  }
}
```

**Error (404 Not Found):**
```json
{
  "error": {
    "message": "Task not found",
    "statusCode": 404
  }
}
```

**Error (400 Bad Request):**
```json
{
  "error": {
    "message": "Title cannot be empty",
    "statusCode": 400
  }
}
```

### 5. Delete Task  

**DELETE** `/api/tasks/:id`

Delete a task by its ID.

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

**Error (404 Not Found):**
```json
{
  "error": {
    "message": "Task not found", 
    "statusCode": 404
  }
}
```

## Task Model

```typescript
interface Task {
  id: string;              // Auto-generated unique identifier
  title: string;           // Required field (3-100 characters)
  description?: string;    // Optional field (max 500 characters)
  completed: boolean;      // Default: false
  priority?: "low" | "medium" | "high";  // Optional priority level
  dueDate?: Date;          // Optional due date (ISO string format)
  createdAt: Date;         // Auto-generated timestamp
}
```

## Task Priority Rules

- **Priority Values**: `"low"`, `"medium"`, `"high"` (optional)
- **High Priority Constraint**: When priority is set to `"high"`:
  - `dueDate` must be provided  
  - `dueDate` must be within 7 days from the current date
  - Validation error returned if due date is more than 7 days ahead

## Default Sorting Behavior

- **GET /api/tasks** returns tasks sorted by `dueDate` in ascending order
- Tasks without `dueDate` appear at the end of the list
- No query parameters needed - sorting is automatic

## Task Editing Restrictions

- **Completed Tasks**: Tasks with `completed: true` cannot be modified
- Any PUT request to a completed task returns a 400 error
- This prevents accidental changes to finished work

## Example Usage with cURL

### Create a new task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn TypeScript", "description": "Complete TypeScript tutorial", "priority": "medium"}'
```

### Create a high priority task (with due date constraint)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Fix critical bug", "description": "Urgent production issue", "priority": "high", "dueDate": "2026-02-25T00:00:00.000Z"}'
```

### Get all tasks  
```bash
curl http://localhost:3000/api/tasks
```

### Get specific task
```bash
curl http://localhost:3000/api/tasks/task_1
```

### Update a task
```bash
curl -X PUT http://localhost:3000/api/tasks/task_1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a task
```bash
curl -X DELETE http://localhost:3000/api/tasks/task_1
```

## Health Check

**GET** `/health`

Check if the API is running.

**Response:**
```json
{
  "status": "ok"
}
```

## Notes

- Data is stored in memory and will be lost when the server restarts
- IDs are auto-generated in the format `task_1`, `task_2`, etc.
- All string inputs are trimmed of whitespace
- Title is required for creating tasks (3-100 characters)
- Description is optional (max 500 characters)
- Priority validation: must be "low", "medium", or "high"
- High priority tasks must have a due date within 7 days
- Tasks are automatically sorted by due date (ascending)
- Completed tasks cannot be modified
- All other fields are optional when updating tasks

Or open in your browser: [http://localhost:3000/health](http://localhost:3000/health)

## Project Structure

```
backend/
├── src/
│   ├── app.ts              # Express app configuration
│   ├── server.ts           # Server entry point
│   ├── controllers/        # Request handlers
│   │   └── health.controller.ts
│   ├── routes/             # API routes
│   │   └── health.routes.ts
│   ├── middleware/         # Custom middleware
│   │   └── errorHandler.ts
│   └── models/             # Data models (empty - for your implementation)
├── .env                    # Environment variables
├── package.json
├── tsconfig.json           # TypeScript configuration
└── nodemon.json            # Nodemon configuration
```

## Environment Variables

The `.env` file contains:
```
PORT=3000
```

You can modify the port if needed.

## Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start the production server (requires build first)

## For Backend-Only Candidates

You will implement the task management API in this backend. Focus on:
- Creating proper API endpoints in `routes/`
- Implementing controllers in `controllers/`
- Adding data models/interfaces in `models/`
- Implementing validation and error handling
- Using in-memory storage (no database required)

## For Full-Stack Candidates

This backend will serve as the API for your Angular frontend. Make sure to:
- Enable CORS if needed
- Test endpoints before integrating with frontend
- Follow RESTful conventions

Good luck! 🚀
