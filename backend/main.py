from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import profile
from database import ping_db

app = FastAPI(title="Incubation Portal API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development, allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await ping_db()

@app.get("/")
async def root():
    return {"message": "Welcome to Incubation Portal API"}

# Include routes
app.include_router(profile.router)
