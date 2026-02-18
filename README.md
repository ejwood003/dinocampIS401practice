# DinoCamp Roster Management System

A full-stack web application for managing camper rosters at Dino Discovery Camp. This application allows administrators to view and manage camper information, including usernames, contact details, and roles.

## 🦕 Project Overview

DinoCamp is a modern roster management system built with React and Express.js, featuring a clean and intuitive interface for viewing and editing camper profiles. The application connects to a PostgreSQL database to store and retrieve camper information in real-time.

### Key Features

- **Camper Roster Display**: View all enrolled campers with their details
- **Username Management**: Edit camper usernames directly from the interface
- **Real-time Updates**: Changes are saved to the database and reflected immediately
- **Responsive Design**: Modern UI built with Tailwind CSS and shadcn/ui components
- **RESTful API**: Backend API for managing user data

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching and caching

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **pg** - PostgreSQL client for Node.js
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd dino-camp-roster-frontend-only
```

### 2. Install Dependencies

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
cd ..
```

### 3. Database Setup

#### Option A: Using PostgreSQL Command Line (psql)

1. **Create the database**:

```bash
psql -U postgres
```

```sql
CREATE DATABASE dinocamp;
\c dinocamp
```

2. **Run the schema**:

```bash
psql -U postgres -d dinocamp -f db/schema.sql
```

3. **Seed the database**:

```bash
psql -U postgres -d dinocamp -f db/seed.sql
```

#### Option B: Using pgAdmin4

1. Open pgAdmin4 and connect to your PostgreSQL server (`Postgres@13IS403` or similar)
2. Right-click on **Databases** → **Create → Database...**
3. Name it `dinocamp` and set owner to `postgres`
4. Right-click on the `dinocamp` database → **Query Tool**
5. Copy and paste the contents of `db/schema.sql` and execute
6. Copy and paste the contents of `db/seed.sql` and execute

### 4. Configure Environment Variables

1. Navigate to the backend directory:

```bash
cd backend
```

2. Copy the example environment file:

```bash
cp .env.example .env
```

3. Edit `.env` with your database credentials:

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/dinocamp
PORT=3000
```

**Important**: Update the `DATABASE_URL` if your PostgreSQL credentials differ:
- Replace `postgres` (username) if different
- Replace `postgres` (password) if different
- Replace `localhost:5432` if your PostgreSQL runs on a different host/port
- The database name `dinocamp` should remain the same

### 5. Run the Application

You'll need **two terminal windows** running simultaneously:

#### Terminal 1: Backend Server

```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:3000`

#### Terminal 2: Frontend Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:8080`

### 6. Access the Application

Open your browser and navigate to:

```
http://localhost:8080
```

You should see the DinoCamp roster interface with seeded camper data.

## 📁 Project Structure

```
dino-camp-roster-frontend-only/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utility functions
│   │   └── main.tsx         # Application entry point
│   ├── public/              # Static assets
│   └── index.html           # HTML template
├── backend/                  # Express.js backend
│   ├── server.js            # Main server file
│   ├── package.json         # Backend dependencies
│   └── .env                 # Environment variables (not in git)
├── db/                      # Database scripts
│   ├── schema.sql           # Database schema
│   └── seed.sql             # Seed data
├── package.json             # Frontend dependencies
└── README.md               # This file
```

## 🔌 API Endpoints

The backend provides the following REST API endpoints:

### Health Check

```http
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "database": "connected"
}
```

### Get All Users

```http
GET /api/users
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Alex Saurus",
    "username": "alex_saurus",
    "emoji": "🦕",
    "email": "alex.saurus@example.com",
    "role": "camper"
  },
  ...
]
```

## 🗄️ Database Schema

### Users Table

| Column      | Type          | Constraints           |
|-------------|---------------|-----------------------|
| id          | SERIAL        | PRIMARY KEY           |
| username    | VARCHAR(50)   | UNIQUE, NOT NULL      |
| first_name  | VARCHAR(100)  | NOT NULL              |
| last_name   | VARCHAR(100)  | NOT NULL              |
| email       | VARCHAR(255)  | UNIQUE, NOT NULL      |
| role        | VARCHAR(50)   | NOT NULL              |
| created_at  | TIMESTAMPTZ   | DEFAULT NOW()         |

## 🐛 Troubleshooting

### Frontend shows blank page

- **Check the terminal** for Vite errors
- Ensure you're running `npm run dev` from the project root (not the `frontend` folder)
- Clear browser cache and hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Check browser console for JavaScript errors

### Backend can't connect to database

- Verify PostgreSQL is running: `pg_isready` or check pgAdmin4
- Confirm `.env` file exists in `backend/` directory
- Verify `DATABASE_URL` in `.env` matches your PostgreSQL credentials
- Test connection manually: `psql -U postgres -d dinocamp`

### Port already in use

- **Frontend (8080)**: Change port in `vite.config.ts`:
  ```typescript
  server: {
    port: 8081, // or any available port
  }
  ```
- **Backend (3000)**: Change `PORT` in `backend/.env`:
  ```env
  PORT=3001
  ```

### Database errors

- Ensure the `dinocamp` database exists
- Verify schema has been run (`db/schema.sql`)
- Check that seed data has been inserted (`db/seed.sql`)
- Review PostgreSQL logs for detailed error messages

### Module not found errors

- Delete `node_modules` and reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```
- Do the same in the `backend` directory if backend errors occur

## 📝 Available Scripts

### Frontend Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

### Backend Scripts

- `npm run dev` - Start development server with nodemon (auto-restart)
- `npm start` - Start production server

## 🔒 Environment Variables

### Backend (.env)

| Variable      | Description                          | Example                                    |
|---------------|--------------------------------------|--------------------------------------------|
| DATABASE_URL  | PostgreSQL connection string         | postgres://user:pass@localhost:5432/db    |
| PORT          | Server port                          | 3000                                       |

**Never commit `.env` files to version control!**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of an academic course (IS 401) and is for educational purposes.

## 👤 Author

**Ethan** - IS 401 Student

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

**Need Help?** Check the troubleshooting section above or review the error messages in your terminal/browser console for specific guidance.
