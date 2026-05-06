from pydantic import BaseModel, HttpUrl
from typing import List, Optional
from datetime import datetime

class ProjectBase(BaseModel):
    title: str
    description: str
    technologies: List[str]
    githubLink: Optional[str] = None
    liveLink: Optional[str] = None
    image: str
    category: str
    status: str = "Completed"

class ProjectCreate(ProjectBase):
    pass

class ProjectResponse(ProjectBase):
    id: str
    createdAt: datetime
