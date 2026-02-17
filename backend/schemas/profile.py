from pydantic import BaseModel, Field
from typing import List, Dict, Optional
from datetime import datetime

class ProfileBase(BaseModel):
    industry_sector: Dict[str, List[str]] = Field(default_factory=dict)
    amenities: Dict[str, bool] = Field(default_factory=dict)
    support_types: Dict[str, bool] = Field(default_factory=dict)
    description: Optional[str] = None

class ProfileCreate(ProfileBase):
    pass

class ProfileUpdate(ProfileBase):
    status: Optional[str] = "draft"

class ProfileInDB(ProfileBase):
    id: str = Field(alias="_id")
    user_id: str
    status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        populate_by_name = True
