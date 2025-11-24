"""
Pydantic models for request/response validation.
"""
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional


class BalconySize(BaseModel):
    length: float = Field(..., description="Length of balcony in meters", gt=0)
    width: float = Field(..., description="Width of balcony in meters", gt=0)


class PlanRequest(BaseModel):
    """Request model for garden plan generation."""
    balcony_size: BalconySize
    orientation: str = Field(
        ..., 
        description="Balcony orientation",
        pattern="^(north|south|east|west|northeast|northwest|southeast|southwest)$"
    )
    sunlight: str = Field(
        ...,
        description="Amount of sunlight",
        pattern="^(full|partial|shade)$"
    )
    plants: List[str] = Field(..., description="List of plants user wants to grow", min_length=1)


class PotPlacement(BaseModel):
    """Individual pot placement in the layout."""
    plant: str
    size: str = Field(..., description="Pot size (e.g., 'small', 'medium', 'large')")
    position: str = Field(..., description="Position description (e.g., 'back-left', 'center')")
    coordinates: Optional[Dict[str, float]] = None
    notes: Optional[str] = None


class LayoutPlan(BaseModel):
    """Layout plan with pot placements."""
    total_pots: int
    pots: List[PotPlacement]
    total_area_used: float
    notes: Optional[str] = None


class CareTask(BaseModel):
    """Weekly care task."""
    week: str
    tasks: List[str]


class PlanResponse(BaseModel):
    """Response model for garden plan."""
    layout: LayoutPlan
    plants: List[Dict[str, Any]]  # Plant details with recommendations
    pot_sizes: Dict[str, str]  # Map of plant -> pot size
    care_calendar: List[CareTask]  # Weekly care schedule
    warnings: List[str] = []
    recommendations: Optional[str] = None
    estimated_yield: Optional[str] = None
