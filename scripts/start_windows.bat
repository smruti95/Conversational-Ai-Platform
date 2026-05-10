@echo off
echo Starting Local AI Chatbot...

start cmd /k "cd backend && python -m venv .venv && .venv\Scripts\activate && pip install -r requirements.txt && uvicorn app.main:app --reload"
start cmd /k "cd frontend && npm install && npm run dev"

echo Backend and Frontend are starting in separate windows.
pause
