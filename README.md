# EcoReward Prototype

This workspace contains a React frontend and a Django backend prototype for an eco reward game using YOLO object detection.

## Structure

- `frontend/` - React app built with Vite
- `backend/` - Django API with SQLite database and YOLO detection endpoint

## Getting started

### Backend

1. Open a terminal in `d:\EcoReward\backend`
2. Create and activate a Python environment
   - PowerShell:
     ```powershell
     python -m venv .venv
     .\.venv\Scripts\Activate.ps1
     ```
3. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
4. Create database tables:
   ```powershell
   python manage.py migrate
   ```
5. Create a superuser (optional):
   ```powershell
   python manage.py createsuperuser
   ```
6. Start the Django server:
   ```powershell
   python manage.py runserver
   ```

### Frontend

1. Open a terminal in `d:\EcoReward\frontend`
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the development server:
   ```powershell
   npm run dev
   ```

### Notes

- The frontend calls the backend at `http://127.0.0.1:8000/api`
- The YOLO endpoint expects an uploaded image and returns detected objects
- Authentication is handled with JWT tokens
- The leaderboard stores scores in SQLite
