from datetime import datetime
from typing import Optional, List, Dict
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.profile import ProfileModel
from schemas.profile import ProfileCreate, ProfileUpdate

class ProfileService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.collection = db["profiles"]

    async def get_profile(self, user_id: str) -> Optional[dict]:
        return await self.collection.find_one({"user_id": user_id})

    async def create_profile(self, user_id: str, profile_data: ProfileCreate) -> dict:
        new_profile = ProfileModel(
            user_id=user_id,
            **profile_data.dict(),
            status="submitted"
        )
        profile_dict = new_profile.dict()
        await self.collection.insert_one(profile_dict)
        return profile_dict

    async def update_profile(self, user_id: str, profile_data: ProfileUpdate) -> Optional[dict]:
        update_data = profile_data.dict(exclude_unset=True)
        update_data["updated_at"] = datetime.utcnow()
        
        result = await self.collection.update_one(
            {"user_id": user_id},
            {"$set": update_data}
        )
        if result.modified_count:
            return await self.get_profile(user_id)
        return None

    async def save_draft(self, user_id: str, profile_data: ProfileUpdate) -> dict:
        existing = await self.get_profile(user_id)
        update_data = profile_data.dict(exclude_unset=True)
        update_data["updated_at"] = datetime.utcnow()
        update_data["status"] = "draft"

        if existing:
            await self.collection.update_one(
                {"user_id": user_id},
                {"$set": update_data}
            )
        else:
            new_profile = ProfileModel(
                user_id=user_id,
                **profile_data.dict(),
                status="draft"
            )
            await self.collection.insert_one(new_profile.dict())
        
        return await self.get_profile(user_id)
