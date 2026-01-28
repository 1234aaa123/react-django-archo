#!/usr/bin/env bash
# Exit on error
set -o errexit

# Build frontend
echo "Building Frontend..."
npm install --prefix frontend
npm run build --prefix frontend

# Build backend
echo "Building Backend..."
pip install -r backend/requirements.txt

# Collect static files
echo "Collecting Static Files..."
python backend/manage.py collectstatic --noinput

# Apply migrations
echo "Applying Migrations..."
python backend/manage.py migrate
