from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import connect_to_mongo, close_mongo_connection
from app.routes import auth_routes, project_routes, contact_routes

app = FastAPI(title="AI Engineer Portfolio API")

# CORS Middleware
origins = [
    "http://localhost:5173", # Vite default
    "http://localhost:3000",
    "*" # Change in production
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

# Include Routers
app.include_router(auth_routes.router, prefix="/api/auth", tags=["Auth"])
app.include_router(project_routes.router, prefix="/api/projects", tags=["Projects"])
app.include_router(contact_routes.router, prefix="/api/contact", tags=["Contact"])

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Engineer Portfolio API"}
