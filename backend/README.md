# Backend - Local AI Chatbot

FastAPI service for communicating with Ollama.

## Setup
```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## API Endpoints
- `POST /api/chat`: Send a message to the AI.
- `GET /api/health`: Check server status.
