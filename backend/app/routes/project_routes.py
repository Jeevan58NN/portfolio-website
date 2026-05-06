from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from datetime import datetime
from bson import ObjectId
from app.models.project_model import ProjectCreate, ProjectResponse
from app.database import get_database
from app.utils.auth import get_current_admin

router = APIRouter()

def fix_id(project):
    project["id"] = str(project["_id"])
    return project

@router.get("/", response_model=List[ProjectResponse])
async def get_projects():
    db = get_database()
    projects_cursor = db.projects.find().sort("createdAt", -1)
    projects = await projects_cursor.to_list(length=100)
    return [fix_id(p) for p in projects]

@router.get("/{id}", response_model=ProjectResponse)
async def get_project(id: str):
    db = get_database()
    project = await db.projects.find_one({"_id": ObjectId(id)})
    if project:
        return fix_id(project)
    raise HTTPException(status_code=404, detail="Project not found")

@router.post("/", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
async def create_project(project: ProjectCreate, current_admin: dict = Depends(get_current_admin)):
    db = get_database()
    project_dict = project.dict()
    project_dict["createdAt"] = datetime.utcnow()
    new_project = await db.projects.insert_one(project_dict)
    created_project = await db.projects.find_one({"_id": new_project.inserted_id})
    return fix_id(created_project)

@router.put("/{id}", response_model=ProjectResponse)
async def update_project(id: str, project: ProjectCreate, current_admin: dict = Depends(get_current_admin)):
    db = get_database()
    update_result = await db.projects.update_one(
        {"_id": ObjectId(id)}, {"$set": project.dict()}
    )
    if update_result.modified_count == 1:
        updated_project = await db.projects.find_one({"_id": ObjectId(id)})
        return fix_id(updated_project)
    
    existing = await db.projects.find_one({"_id": ObjectId(id)})
    if existing:
        return fix_id(existing)
    raise HTTPException(status_code=404, detail="Project not found")

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_project(id: str, current_admin: dict = Depends(get_current_admin)):
    db = get_database()
    delete_result = await db.projects.delete_one({"_id": ObjectId(id)})
    if delete_result.deleted_count == 1:
        return None
    raise HTTPException(status_code=404, detail="Project not found")
