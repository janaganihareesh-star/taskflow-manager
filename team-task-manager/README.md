# TaskFlow — Team Task Manager

TaskFlow is a modern, full-stack MERN application designed for efficient team collaboration and project management. It features a robust role-based access control system, real-time dashboard statistics, and an intuitive Kanban board for task tracking.

## Live Demo
- **Frontend**: https://[your-frontend].up.railway.app
- **Backend API**: https://[your-backend].up.railway.app/api/health

## Features
- **Role-Based Access Control**: Admins can manage projects and members, while members focus on task execution.
- **Project Management**: Create, update, and track multiple projects with dedicated team members.
- **Kanban Board**: Drag-and-drop style task tracking with status updates (Todo, In Progress, Completed).
- **Dynamic Dashboard**: Real-time stats on total, completed, pending, and overdue tasks.
- **Premium UI/UX**: Responsive design with smooth animations, shimmer loading states, and a glassmorphism design system.
- **AI Assistant (Groq)**: Built-in chatbot powered by Llama 3.1 via Groq SDK for instant support on using the platform.

## Tech Stack
| Component | Technology |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, Headless UI, Lucide React |
| **Backend** | Node.js, Express |
| **Database** | MongoDB, Mongoose |
| **Authentication** | JWT (JSON Web Tokens), Bcrypt.js |
| **Deployment** | Railway (Monorepo setup) |
| **AI Engine** | Groq (Llama 3.1) |

## Local Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd team-task-manager
```

### 2. Backend Setup
```bash
cd server
npm install
# Create .env from .env.example and fill in MONGO_URI, JWT_SECRET, and GROQ_API_KEY
npm run dev
```

### 3. AI Assistant Setup (Optional but Recommended)
To enable the built-in AI Assistant:
1. **Get your free Groq key**: Go to [console.groq.com](https://console.groq.com), sign up, and create an API Key.
2. **Add to server/.env**: Set `GROQ_API_KEY=gsk_your_key_here`.
3. **Restart backend**: The assistant will be live immediately!

### 4. Frontend Setup
```bash
cd ../client
npm install
# Create .env from .env.example and fill in VITE_API_URL
npm run dev
```

## Environment Variables

### Server (`server/`)
| Variable | Description |
| :--- | :--- |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `PORT` | Server port (default: 5000) |
| `CLIENT_URL` | URL of the frontend (for CORS) |
| `GROQ_API_KEY` | API Key from console.groq.com |

### Client (`client/`)
| Variable | Description |
| :--- | :--- |
| `VITE_API_URL` | Base URL of the Backend API |

## API Endpoints

| Method | Endpoint | Description | Auth | Role |
| :--- | :--- | :--- | :--- | :--- |
| POST | `/api/auth/signup` | Create new account | No | Any |
| POST | `/api/auth/login` | Login to account | No | Any |
| GET | `/api/auth/me` | Get current user | Yes | Any |
| GET | `/api/projects` | Get all projects | Yes | Admin/Member |
| POST | `/api/projects` | Create project | Yes | Admin |
| GET | `/api/tasks` | Get all tasks | Yes | Admin/Member |
| GET | `/api/tasks/dashboard`| Get stats | Yes | Admin/Member |
| GET | `/api/health` | Health check | No | Any |

## Deployment (Railway)
Both frontend and backend are optimized for Railway deployment using the provided `railway.json` and Express static server for the frontend.
