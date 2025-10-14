# Weather App

A full-stack weather application built with FastAPI (backend) and React (frontend).

## Features

- Modern, responsive UI with gradient design
- City input with real-time feedback
- Navigation between Today and Forecast views
- Glass-morphism design effects

## Project Structure

```
fastApi/
├── backend/           # FastAPI backend
│   ├── app/
│   │   ├── main.py   # Main FastAPI application
│   │   └── api/      # API routes
│   └── test_main.http # API testing
├── frontend/          # React frontend
│   ├── src/          # Source code
│   ├── public/       # Public assets
│   └── package.json  # Dependencies
└── requirements.txt   # Python dependencies
```

## Setup Instructions

### Backend (FastAPI)
1. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the server:
   ```bash
   cd backend
   uvicorn app.main:app --reload
   ```

### Frontend (React)
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Start development server:
   ```bash
   npm start
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## API Endpoints

- `GET /api/weather` - Get weather data

## Technologies Used

- **Backend**: FastAPI, Python, Uvicorn
- **Frontend**: React, React Router, CSS3
- **Styling**: Modern CSS with gradients and animations
