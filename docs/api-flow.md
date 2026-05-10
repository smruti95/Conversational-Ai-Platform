# API Flow

Detailed sequence of the chat API interaction.

## `/api/chat` [POST]

### Request Body
```json
{
  "message": "Hello, AI!",
  "model": "llama3",
  "stream": false
}
```

### Flow
1. **Frontend**: Sends Request -> `backend/app/api/routes/chat.py`
2. **Backend Router**: Calls `OllamaService.generate_response()`
3. **Ollama Service**: Sends HTTP POST -> `http://localhost:11434/api/chat`
4. **Ollama (External)**: Processes LLM logic -> Returns JSON
5. **Ollama Service**: Parses JSON -> Returns Pydantic Schema
6. **Backend Router**: Returns 200 OK -> `ChatResponse`
7. **Frontend**: Receives Response -> Updates Chat State
