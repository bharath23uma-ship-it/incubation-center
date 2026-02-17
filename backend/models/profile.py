from datetime import datetime
from typing import List, Dict, Optional
from pydantic import BaseModel, Field

class ProfileModel(BaseModel):
    user_id: str
    industry_sector: Dict[str, List[str]]
    amenities: Dict[str, bool]
    support_types: Dict[str, bool]
    description: Optional[str] = None
    status: str = "draft"  # draft or submitted
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
