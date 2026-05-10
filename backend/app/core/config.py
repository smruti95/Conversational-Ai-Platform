from pydantic_settings import BaseSettings
from typing import List, Optional
from pydantic import computed_field

class Settings(BaseSettings):
    APP_NAME: str = "Local AI Chatbot"
    DEBUG: bool = True
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    DEFAULT_MODEL: str = "llama3"
    ALLOW_ORIGINS: List[str] = ["*"]
    
    # Auth Settings
    SECRET_KEY: str = "09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7" # Change in production
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 days
    
    # Database Settings
    DATABASE_URL: str = "postgresql://postgres:password@localhost:5432/chatbot_db"

    class Config:
        env_file = ".env"

settings = Settings()
