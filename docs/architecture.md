# Project Architecture

The Local AI Chatbot follows a standard Client-Server architecture.

## Components

### 1. Frontend (React + Vite)
- **State Management**: React Context API.
- **Styling**: Vanilla CSS with modern aesthetics.
- **Communication**: REST API calls to the FastAPI backend.

### 2. Backend (FastAPI)
- **Framework**: FastAPI (Python).
- **Service Layer**: Handles communication with Ollama.
- **Schema**: Pydantic for request/response validation.

### 3. LLM Provider (Ollama)
- Runs locally on the user's machine.
- Provides a REST API (default port 11434).
- Models are downloaded and managed by Ollama.

## Data Flow
1. User enters message in UI.
2. Frontend sends POST request to `/api/chat`.
3. Backend receives request, validates schema.
4. Backend calls Ollama's `/api/generate` or `/api/chat` endpoint.
5. Ollama processes and returns LLM output.
6. Backend formats and returns response to Frontend.
7. UI updates with the AI message.
