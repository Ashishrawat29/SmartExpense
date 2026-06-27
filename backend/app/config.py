from pydantic_settings import BaseSettings
from dotenv import load_dotenv
import os

load_dotenv()

class Settings(BaseSettings):
    app_name: str = "SmartExpense API"
    secret_key: str = os.getenv("SECRET_KEY", "changeme-in-production")
    algorithm: str = "HS256"
    frontend_url: str = os.getenv("FRONTEND_URL", "http://localhost:5173")

settings = Settings()
