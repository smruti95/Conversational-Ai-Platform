# Setup Guide

Follow these steps to get the environment ready.

## 1. Install Ollama
Download and install from [ollama.com](https://ollama.com).
After installation, pull the default model:
```bash
ollama pull llama3
```

## 2. Backend Setup
1. Create a virtual environment:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```
2. Install dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
3. Configure `.env`:
   ```env
   OLLAMA_BASE_URL=http://localhost:11434
   MODEL_NAME=llama3
   ```

## 3. Frontend Setup
1. Install Node.js dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
