from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from datetime import datetime
from bson import ObjectId
from app.models.contact_model import ContactCreate, ContactResponse
from app.database import get_database
from app.utils.auth import get_current_admin

router = APIRouter()

def fix_id(contact):
    contact["id"] = str(contact["_id"])
    return contact

@router.post("/", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
async def save_contact_message(contact: ContactCreate):
    db = get_database()
    contact_dict = contact.dict()
    contact_dict["timestamp"] = datetime.utcnow()
    new_contact = await db.contacts.insert_one(contact_dict)
    created_contact = await db.contacts.find_one({"_id": new_contact.inserted_id})
    return fix_id(created_contact)

@router.get("/", response_model=List[ContactResponse])
async def get_contact_messages(current_admin: dict = Depends(get_current_admin)):
    db = get_database()
    contacts_cursor = db.contacts.find().sort("timestamp", -1)
    contacts = await contacts_cursor.to_list(length=100)
    return [fix_id(c) for c in contacts]
