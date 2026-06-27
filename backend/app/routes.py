from fastapi import APIRouter, HTTPException
from .models import PredictRequest, PredictResponse, AnomalyResponse
from .ml_model import predict_next_month, detect_anomalies, category_breakdown

router = APIRouter()


@router.post("/predict", response_model=PredictResponse)
async def predict(req: PredictRequest):
    if len(req.expenses) == 0:
        raise HTTPException(status_code=400, detail="At least one expense is required.")

    predicted, average, recommendation, confidence = predict_next_month(req.expenses)
    breakdown = category_breakdown(req.expenses)

    slope_indicator = predicted - average
    if slope_indicator > 50:
        trend = "increasing"
    elif slope_indicator < -50:
        trend = "decreasing"
    else:
        trend = "stable"

    return PredictResponse(
        predicted_amount=round(predicted, 2),
        average_spending=round(average, 2),
        recommendation=recommendation,
        confidence=confidence,
        trend=trend,
        category_breakdown=breakdown,
    )


@router.post("/anomalies", response_model=AnomalyResponse)
async def anomalies(req: PredictRequest):
    if len(req.expenses) < 3:
        return AnomalyResponse(
            anomalies=[],
            message="Need at least 3 months of data for anomaly detection.",
        )

    found = detect_anomalies(req.expenses)
    msg = (
        f"Found {len(found)} anomalous month(s) in your spending."
        if found
        else "No spending anomalies detected. Your spending looks consistent!"
    )
    return AnomalyResponse(anomalies=found, message=msg)
