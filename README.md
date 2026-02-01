
# SkillFlow AI - Complete Application

SkillFlow AI is an advanced AI-powered learning platform designed to provide personalized learning paths, career mentorship, gamification, and interactive learning experiences. This repository contains both the frontend and backend components of the application.

## Project Overview

SkillFlow AI combines modern web technologies with artificial intelligence to create a comprehensive learning ecosystem. The platform helps users discover their interests, plan their career trajectories, access learning content, engage with mentors, and track their progress through gamification.

---

## Frontend

### Overview
The frontend is a React-based web application built with modern JavaScript frameworks and libraries. It provides an intuitive, responsive user interface for students, professionals, and mentors to interact with the SkillFlow AI platform.

**Design Reference:** https://www.figma.com/design/CWqpbMyBV34l0PLSba55ul/SkillFlow-AI-Frontend-Design

### Technologies Used
- **React** - UI library for building interactive components
- **React Router** - Client-side routing and navigation
- **Tailwind CSS** - Utility-first CSS framework for styling
- **CSS Modules** - Component-scoped styling
- **Axios** - HTTP client for API requests
- **Context API** - State management for global app state

### Key Features

#### 1. **Pages & Routes**
- **LandingPage** - Marketing homepage with hero section, features, pricing, and call-to-action
- **LoginPage** - User authentication and login interface
- **DashboardPage** - Main dashboard showing user progress, courses, and recommendations
- **LearningPage** - Interactive learning interface with course content and modules
- **CareerTrajectoryPage** - Career path planning and exploration tools
- **MentorDashboardPage** - Mentor interface for managing mentees and sessions
- **ProfilePage** - User profile management and settings
- **SettingsPage** - Application preferences and configuration
- **VideoCallPage** - Live mentorship and video consultation interface
- **InternshipsPage** - Internship opportunities and job listings

#### 2. **Core Components**
- **Navigation** - Header navigation with user menu and theme toggle
- **Hero** - Landing page hero section
- **LoginModal** - Modal for user authentication
- **DashboardDemo** - Dashboard showcase for guests
- **FeaturesSection** - Feature highlights on landing page
- **PricingSection** - Pricing tiers display
- **StatsSection** - Platform statistics and testimonials
- **LearningPathsSection** - Featured learning paths
- **MentorshipSection** - Mentorship program details
- **InternshipsSection** - Internship opportunities section
- **CareerTrajectory** - Career planning visualization
- **InterestQuiz** - Interactive quiz for interest discovery
- **ComparisonTable** - Feature/plan comparison display
- **ProblemSection** - Problem statement and solution
- **AiChatbot / ChatbotWidget** - AI-powered chatbot interface
- **ThemeToggler** - Dark/light mode switcher

#### 3. **Directory Structure**
```
src/
├── components/        # Reusable UI components
│   ├── games/        # Gamification game components
│   ├── services/     # Service-related components
│   ├── ui/           # Generic UI components
│   └── figma/        # Figma design components
├── pages/            # Page components (one per route)
├── context/          # React Context for state management
│   └── ThemeContext.js
├── services/         # API and external service clients
│   └── grok.js       # Grok AI integration
├── styles/           # Global stylesheets
├── setupProxy.js     # Proxy configuration for development
├── App.js            # Main App component
└── index.js          # React DOM render entry point
```

#### 4. **Styling**
- **Tailwind CSS** for responsive design and utility classes
- **PostCSS** for CSS processing
- **Custom CSS** in `styles/globals.css` for global styles
- **craco** for Create React App configuration extension

#### 5. **Build & Deployment**
- **Development**: `npm run dev` - Starts development server with hot reload
- **Build**: `npm run build` - Produces optimized production build in `build/` directory
- **Preview**: Built files are served from `build/` directory with `index.html`

### Running the Frontend

```bash
# Install dependencies
npm i

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Backend

### Overview
The backend is built with Django and Django REST Framework (DRF), providing a robust API server for the SkillFlow AI platform. It handles user authentication, course management, learning paths, mentorship coordination, gamification, and data persistence.

### Technologies Used
- **Django** - Python web framework for backend development
- **Django REST Framework** - REST API toolkit for building APIs
- **SQLite** - Database for development (db.sqlite3)
- **Python** - Backend programming language
- **Django Admin** - Built-in admin interface for data management

### Project Structure

```
backend/
├── skillflow_project/     # Main project settings and configuration
│   ├── settings.py        # Django settings and configuration
│   ├── urls.py            # Root URL routing
│   ├── wsgi.py            # WSGI application entry point
│   ├── asgi.py            # ASGI application for async support
│   ├── socket_app.py      # WebSocket configuration (real-time features)
│   └── __init__.py
├── users/                 # User management app
│   ├── models.py          # User model and related models
│   ├── views.py           # Authentication and user endpoints
│   ├── serializers.py     # DRF serializers for user data
│   ├── urls.py            # User-related routes
│   ├── backends.py        # Custom authentication backends
│   └── migrations/        # Database migrations
├── courses/               # Course and learning content app
│   ├── models.py          # Course, Lesson, Module models
│   ├── views.py           # Course endpoints and learning APIs
│   ├── serializers.py     # Course data serializers
│   ├── urls.py            # Course routes
│   ├── services.py        # Business logic for courses
│   ├── data/
│   │   └── learning_paths.json  # Learning path definitions
│   └── migrations/        # Database migrations
├── gamification/          # Gamification and rewards app
│   ├── models.py          # Points, badges, achievements models
│   ├── views.py           # Gamification endpoints
│   └── migrations/        # Database migrations
├── mentorship/            # Mentorship program app
│   ├── models.py          # Mentor, mentee, session models
│   ├── views.py           # Mentorship endpoints
│   └── migrations/        # Database migrations
├── manage.py              # Django management script
├── db.sqlite3             # SQLite database file
├── populate_paths.py      # Script to populate learning paths
├── seed_users.py          # Script to seed initial user data
└── test_gemini_key.py     # Utility script for testing Gemini AI key
```

### Core Apps

#### 1. **Users App** (`users/`)
**Purpose:** User authentication, registration, and profile management

**Models:**
- `User` - Extended Django User model with additional profile fields
- User roles: Student, Mentor, Admin

**API Endpoints:**
- `POST /api/users/register/` - User registration
- `POST /api/users/login/` - User login
- `GET /api/users/profile/` - Get user profile
- `PUT /api/users/profile/` - Update user profile
- `POST /api/users/logout/` - User logout

**Features:**
- JWT token authentication
- Email verification
- Password reset/change
- User preferences management

#### 2. **Courses App** (`courses/`)
**Purpose:** Learning content, courses, lessons, and learning path management

**Models:**
- `Course` - Main course container
- `Module` - Course modules/sections
- `Lesson` - Individual lessons within modules
- `LearningPath` - Curated learning progression
- `DailyPlan` - Daily learning schedule
- `CareerPath` - Career-specific learning paths

**API Endpoints:**
- `GET /api/courses/` - List all courses
- `GET /api/courses/{id}/` - Get course details
- `GET /api/learning-paths/` - List learning paths
- `POST /api/learning-paths/enroll/` - Enroll in learning path
- `GET /api/lessons/{id}/` - Get lesson content
- `PUT /api/lessons/{id}/complete/` - Mark lesson as complete
- `GET /api/daily-plan/` - Get today's learning plan

**Features:**
- Course browsing and enrollment
- Personalized learning paths
- Progress tracking
- Daily learning recommendations
- Content filtering by skill level and category

#### 3. **Gamification App** (`gamification/`)
**Purpose:** Points, badges, achievements, and user engagement mechanics

**Models:**
- `Points` - User points/score tracking
- `Badge` - Achievement badges
- `Achievement` - User achievements
- `Leaderboard` - User rankings

**API Endpoints:**
- `GET /api/gamification/points/` - Get user points
- `GET /api/gamification/badges/` - Get earned badges
- `GET /api/gamification/leaderboard/` - Get rankings
- `POST /api/gamification/complete-challenge/` - Complete a challenge

**Features:**
- Point accumulation system
- Badge awards for milestones
- Leaderboard rankings
- Streak tracking
- Challenge completions

#### 4. **Mentorship App** (`mentorship/`)
**Purpose:** Mentor-mentee relationship management and session scheduling

**Models:**
- `Mentor` - Mentor profiles with expertise
- `MentorSession` - Scheduled mentorship sessions
- `Feedback` - Session feedback and ratings
- `MenteeProgress` - Mentee progress tracking

**API Endpoints:**
- `GET /api/mentors/` - List available mentors
- `GET /api/mentors/{id}/` - Get mentor profile
- `POST /api/sessions/schedule/` - Schedule mentorship session
- `GET /api/sessions/` - Get user's sessions
- `PUT /api/sessions/{id}/complete/` - Mark session as complete
- `POST /api/sessions/{id}/feedback/` - Submit session feedback

**Features:**
- Mentor discovery and filtering
- Session scheduling and management
- Real-time video calling integration
- Feedback and rating system
- Progress tracking with mentors

### Key Features

#### 1. **Authentication & Security**
- JWT token-based authentication
- Secure password hashing
- User role-based access control (RBAC)
- CORS configuration for frontend integration

#### 2. **API Design**
- RESTful API architecture
- Consistent error handling and responses
- Pagination for list endpoints
- Filtering and search capabilities
- Rate limiting for API protection

#### 3. **Database**
- SQLite for development (easily switchable to PostgreSQL/MySQL)
- Comprehensive data models with relationships
- Database migrations for version control
- Data seeding scripts for initial setup

#### 4. **AI Integration**
- Gemini AI integration for content generation
- Smart recommendations
- Natural language processing for chatbot
- Personalized learning path generation

### Running the Backend

```bash
# Install Python dependencies
pip install -r requirements.txt

# Run database migrations
python manage.py migrate

# Create superuser for admin access
python manage.py createsuperuser

# Seed initial data
python manage.py shell < seed_users.py
python manage.py shell < populate_paths.py

# Run development server
python manage.py runserver

# Access admin panel at http://localhost:8000/admin/
```

### Environment Configuration
Create a `.env` file in the backend root with:
```
DEBUG=True
SECRET_KEY=your-secret-key
GEMINI_API_KEY=your-gemini-api-key
ALLOWED_HOSTS=localhost,127.0.0.1
```

---

## Full Stack Integration

### Frontend-Backend Communication
- Frontend makes API requests to `http://localhost:8000/api/`
- Proxy setup in `setupProxy.js` routes API calls in development
- Authentication tokens passed in request headers
- CORS enabled for cross-origin requests

### Data Flow
1. **User Login** → Frontend sends credentials → Backend validates → Returns JWT token
2. **Browse Courses** → Frontend requests `/api/courses/` → Backend returns course list
3. **Enroll in Course** → Frontend posts enrollment → Backend updates user progress
4. **Complete Lesson** → Frontend marks complete → Backend updates progress and awards points
5. **Schedule Mentorship** → Frontend submits session request → Backend notifies mentor

### Real-time Features
- WebSocket support via Django Channels (configured in `socket_app.py`)
- Live notifications for new messages, session updates
- Real-time leaderboard updates

---

## Development Workflow

### Setup Instructions
1. **Clone the repository**
2. **Install backend dependencies**: `pip install -r requirements.txt`
3. **Install frontend dependencies**: `npm i`
4. **Run database migrations**: `python manage.py migrate`
5. **Start backend**: `python manage.py runserver`
6. **Start frontend**: `npm run dev`
7. **Access application**: http://localhost:3000

### Useful Commands
- Backend API docs: http://localhost:8000/api/
- Django Admin: http://localhost:8000/admin/
- Frontend dev server: http://localhost:3000

---

## Testing

### Backend Testing
```bash
python manage.py test
```

### Frontend Testing
```bash
npm test
```

---

## Deployment

### Frontend
- Build production bundle: `npm run build`
- Deploy `build/` directory to web hosting
- Configure environment variables for production API URLs

### Backend
- Use production database (PostgreSQL/MySQL)
- Set DEBUG=False in settings
- Configure allowed hosts and CORS
- Use production WSGI server (Gunicorn, uWSGI)

---

## Contributing
Please follow the coding standards and create pull requests for new features or bug fixes.

## License
Proprietary - SkillFlow AI

---

**Last Updated:** February 2026
  #   S k i l l - F l o w -  
 