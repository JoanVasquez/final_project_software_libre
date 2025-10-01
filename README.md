# User Management System

A full-stack web application for managing users with CRUD operations, built with React, TypeScript, Node.js, Express, TypeORM, and MySQL.

## Features

- Create, read, update, and delete users
- User data includes: first name, last name, email, and age
- Responsive web interface
- RESTful API backend
- Docker containerization
- MySQL database with TypeORM

## Tech Stack

### Backend
- **Node.js** with **Express.js**
- **TypeScript**
- **TypeORM** for database operations
- **MySQL** database
- **Docker** for containerization

### Frontend
- **React 18** with **TypeScript**
- **Vite** for build tooling
- **Axios** for API calls
- **CSS** for styling

## Project Structure

```
software_libre_final_project/
├── backend/
│   ├── src/
│   │   ├── controller/     # API controllers
│   │   ├── entity/         # TypeORM entities
│   │   ├── repository/     # Data repositories
│   │   ├── routes/         # API routes
│   │   ├── service/        # Business logic
│   │   ├── app.ts          # Express app setup
│   │   └── data-source.ts  # Database configuration
│   ├── docker-compose.yml
│   ├── Dockerfile
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/     # React components
    │   ├── services/       # API service layer
    │   ├── types/          # TypeScript types
    │   └── App.tsx         # Main app component
    ├── docker-compose.yml
    ├── Dockerfile
    └── package.json
```

## Prerequisites

- **Node.js** (v16 or higher)
- **Docker** and **Docker Compose**
- **npm** or **yarn**

## Installation & Setup

### Option 1: Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd software_libre_final_project
   ```

2. **Backend Setup**
   ```bash
   cd backend
   cp .env.example: .env
   # Edit .env file with your configuration
   docker-compose up --build
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   cp .env.example .env
   # Edit .env file with your API URL
   docker-compose up --build
   ```

### Option 2: Local Development

1. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example: .env
   # Configure your local MySQL database in .env
   npm run dev
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```

## Environment Configuration

### Backend (.env)
```env
# Database Configuration
DB_HOST=mysql
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_secure_password_here
DB_DATABASE=crud_db
DB_EXPOSE_PORT=3306

# Application Configuration
APP_PORT=8080
NODE_ENV=development
```

### Frontend (.env)
```env
# API Configuration
VITE_API_URL=http://localhost:8080/api
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/users` | Get all users |
| GET    | `/api/users/:id` | Get user by ID |
| POST   | `/api/users` | Create new user |
| PUT    | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## Available Scripts

### Backend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run docker:dev` - Start with Docker
- `npm run docker:down` - Stop Docker containers
- `npm run docker:clean` - Clean Docker containers and volumes

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Usage

1. Access the frontend at `http://localhost:5173` (Vite dev server) or `http://localhost:3000` (Docker)
2. Access the backend API at `http://localhost:8080`
3. Use the web interface to:
   - View all users in a list
   - Add new users with the "Add New User" button
   - Edit existing users by clicking the edit button
   - Delete users with confirmation

## Database Schema

### User Entity
```typescript
{
  id: number (Primary Key, Auto-generated)
  firstName: string
  lastName: string
  email: string (Unique)
  age: number
  createdAt: Date (Auto-generated)
  updatedAt: Date (Auto-updated)
}
```

## Development

### Adding New Features
1. Backend: Add entities in `src/entity/`, services in `src/service/`, controllers in `src/controller/`
2. Frontend: Add components in `src/components/`, update types in `src/types/`

### Database Migrations
```bash
npm run typeorm migration:generate -- -n MigrationName
npm run typeorm migration:run
```

## License

This project is licensed under the ISC License.