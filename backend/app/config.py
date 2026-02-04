import os
from dotenv import load_dotenv

load_dotenv()

# Do NOT keep secrets in source code. Set MONGO_URI in the environment or in a local .env file (gitignored).
# Defaults to local MongoDB for development (no credentials baked in).
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")

DB_NAME = os.getenv("DB_NAME", "hrms_lite")
