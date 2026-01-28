# Architecture Website

## Overview
- Modern, minimal, responsive architecture website
- React frontend with Axios and React Router
- Django backend with Django REST Framework and SQLite
- Admin dashboard via Django Admin
- Authentication via JWT and Session
- Image upload with media storage

## Structure
- Frontend: [frontend](file:///c:/Users/korom/Desktop/React/frontend)
- Backend: [backend](file:///c:/Users/korom/Desktop/React/backend)

## Prerequisites
- Node.js 18+
- Python 3.11+

## Backend Setup
- Create virtual environment
  - Windows PowerShell: python -m venv venv; venv\\Scripts\\Activate.ps1
- Install dependencies
  - pip install -r backend/requirements.txt
- Environment
  - Copy backend/.env.example to backend/.env
  - Update SECRET_KEY, DEBUG, ALLOWED_HOSTS, CORS_ALLOWED_ORIGINS
- Migrate database
  - python backend/manage.py migrate
- Create superuser
  - python backend/manage.py createsuperuser
- Run server
  - python backend/manage.py runserver
- Admin
  - http://localhost:8000/admin/

## Frontend Setup
- Environment
  - Copy frontend/.env.example to frontend/.env
  - Set VITE_API_URL to http://localhost:8000/api
- Install and run
  - cd frontend
  - npm install
  - npm run dev
- Preview build
  - npm run build
  - npm run preview

## API Endpoints
- Projects
  - GET /api/projects/
  - GET /api/projects/{id}/
  - GET /api/projects/search/?q=&category=
  - POST /api/projects/
  - PUT /api/projects/{id}/
  - DELETE /api/projects/{id}/
- Categories
  - GET /api/categories/
  - POST /api/categories/
  - PUT /api/categories/{id}/
  - DELETE /api/categories/{id}/
- Services
  - GET /api/services/
  - POST /api/services/
  - PUT /api/services/{id}/
  - DELETE /api/services/{id}/
- Team
  - GET /api/team/
  - POST /api/team/
  - PUT /api/team/{id}/
  - DELETE /api/team/{id}/
- Blog
  - GET /api/blog/
  - GET /api/blog/{id}/
  - POST /api/blog/
  - PUT /api/blog/{id}/
  - DELETE /api/blog/{id}/
- Contact
  - POST /api/contact/
- Auth
  - POST /api/token/
  - POST /api/token/refresh/

## Content Management
- Use Django Admin to create categories
- Create projects, upload cover image and gallery images
- Manage services, team members, blog posts
- View contact messages

## Performance
- Images load with loading=\"lazy\"
- Optimized API calls via Axios
- Responsive layout and grid

## Notes
- SQLite database stored at backend/db.sqlite3
- Media files saved under backend/media
- CORS configured for Vite dev server origins

