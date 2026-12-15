# KINGSYRE FASHIONS — Phase 1 starter

Local-development starter for the KINGSYRE FASHIONS e-commerce platform.

## Stack
- React + Vite + Tailwind CSS
- Python + FastAPI
- MySQL + SQLAlchemy
- Axios, React Router, Lucide React

This ZIP contains the Phase 1 foundation: project folders, configuration,
responsive starter storefront, API client, FastAPI health endpoints, and
MySQL connection setup. Product management, authentication, checkout,
Razorpay and Shiprocket are planned for later phases.

## Requirements
- Windows 10/11 (commands below use PowerShell)
- Python 3.12+
- Node.js LTS
- MySQL 8+
- Git (optional)

## 1. Create the database
Open MySQL Workbench and run `database/schema.sql`.
Change the example password in that SQL file before running it, then use the
same password in `backend/.env`.

## 2. Configure backend
From the project root:
```powershell
cd backend
Copy-Item .env.example .env
```
Edit `backend/.env`; replace `CHANGE_ME` in `DATABASE_URL` with your MySQL
application user's password. Generate a secret:
```powershell
python -c "import secrets; print(secrets.token_urlsafe(48))"
```
Put that value in `JWT_SECRET_KEY`.

Create and activate the virtual environment:
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```
Run from the `backend` directory:
```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
API docs: http://localhost:8000/docs

## 3. Configure frontend
Open a second terminal:
```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```
Open http://localhost:5173

## 4. Verify
- Frontend: http://localhost:5173
- API root: http://localhost:8000/
- API health: http://localhost:8000/api/v1/health
- MySQL health: http://localhost:8000/api/v1/health/db

The storefront footer displays backend connectivity. The database health
endpoint returns HTTP 503 if MySQL is unavailable.

## Security notes
- Never commit `.env` files or real credentials.
- Never put payment secrets in frontend `VITE_` variables.
- The local DB account is scoped to this application's database.
- Before production, configure HTTPS, secret management, backups, restricted
  CORS origins, rate limiting, logging, monitoring and migrations.
- Do not accept live payments until Razorpay signature verification and
  server-side order validation are implemented and tested.
