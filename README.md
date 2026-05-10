# Local AI Chatbot

A full-stack local AI chatbot powered by FastAPI and React, using Ollama for local LLM inference.

## Features
- **Local Inference**: No API keys required, uses Ollama.
- **Modern UI**: Responsive React interface with glassmorphism design.
- **FastAPI Backend**: High-performance asynchronous API.
- **Docker Support**: Easy deployment with Docker Compose.

## Quick Start

### Prerequisites
1. [Ollama](https://ollama.com/) installed and running.
2. Python 3.10+
3. Node.js 18+

### Setup
1. **Backend**:
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## License
MIT
