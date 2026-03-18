# Resume Builder Backend

FastAPI backend for the Resume Builder application.

## Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the server:**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Health check |
| `/auth/register` | POST | Register new user |
| `/auth/login` | POST | Login (returns JWT) |
| `/auth/me` | GET | Get current user (protected) |

## Database

SQLite database (`resume_builder.db`) is created automatically on first run.

## Frontend Connection

The frontend expects this backend at `http://localhost:8000`.
