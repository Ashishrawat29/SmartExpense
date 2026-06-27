from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import date


class ExpenseItem(BaseModel):
    month: int = Field(..., ge=1, le=12, description="Month number (1-12)")
    amount: float = Field(..., gt=0)
    category: str
    year: Optional[int] = None
    description: Optional[str] = None


class PredictRequest(BaseModel):
    expenses: List[ExpenseItem]


class PredictResponse(BaseModel):
    predicted_amount: float
    average_spending: float
    recommendation: str
    confidence: str
    trend: str
    category_breakdown: dict


class AnomalyItem(BaseModel):
    month: int
    amount: float
    category: str
    z_score: float


class AnomalyResponse(BaseModel):
    anomalies: List[AnomalyItem]
    message: str
