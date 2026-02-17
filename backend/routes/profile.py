from fastapi import APIRouter, Depends, HTTPException
from database import get_database
from schemas.profile import ProfileCreate, ProfileUpdate
from services.profile import ProfileService

router = APIRouter(prefix="/profile", tags=["profile"])

@router.get("/domains")
async def get_domains():
    # Return static domains for now as per requirement
    return {
        "Retail": ["E-Commerce", "Inventory Management", "Customer Analytics", "Supply Chain", "Point of Sale"],
        "IT (Information Technology)": ["Web Development", "Mobile App Development", "Software Engineering", "Game Development", "Cloud Computing", "AI/ML"],
        "Agriculture": ["Irrigation Systems", "Agro Marketing", "Soil Science", "Crop Management", "Agri Technology", "Organic Farming"],
        "Healthcare": ["Telemedicine", "Medical Devices", "Health Records", "Genomics", "Diagnostics"],
        "Manufacturing": ["Robotics", "Automation", "3D Printing", "Logistics", "Quality Control"]
    }

@router.get("/{user_id}")
async def get_profile(user_id: str, db=Depends(get_database)):
    service = ProfileService(db)
    profile = await service.get_profile(user_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    profile["_id"] = str(profile["_id"])
    return profile

@router.post("/")
async def create_profile(user_id: str, profile_data: ProfileCreate, db=Depends(get_database)):
    service = ProfileService(db)
    profile = await service.create_profile(user_id, profile_data)
    profile["_id"] = str(profile["_id"])
    return profile

@router.post("/draft")
async def save_draft(user_id: str, profile_data: ProfileUpdate, db=Depends(get_database)):
    service = ProfileService(db)
    profile = await service.save_draft(user_id, profile_data)
    profile["_id"] = str(profile["_id"])
    return profile

@router.put("/{user_id}")
async def update_profile(user_id: str, profile_data: ProfileUpdate, db=Depends(get_database)):
    service = ProfileService(db)
    profile = await service.update_profile(user_id, profile_data)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile update failed")
    profile["_id"] = str(profile["_id"])
    return profile
