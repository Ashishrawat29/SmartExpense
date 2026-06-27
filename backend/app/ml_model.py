import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import StandardScaler
from typing import List, Tuple
from .models import ExpenseItem, AnomalyItem


def aggregate_monthly(expenses: List[ExpenseItem]) -> pd.DataFrame:
    """Sum expenses by month."""
    df = pd.DataFrame([e.model_dump() for e in expenses])
    monthly = df.groupby("month")["amount"].sum().reset_index()
    monthly = monthly.sort_values("month")
    return monthly


def predict_next_month(expenses: List[ExpenseItem]) -> Tuple[float, float, str, str]:
    """
    Linear regression over monthly totals to predict next month's spend.
    Returns (predicted, average, recommendation, confidence).
    """
    monthly = aggregate_monthly(expenses)

    if len(monthly) < 2:
        avg = monthly["amount"].mean()
        return avg, avg, "Add more months of data for accurate predictions.", "Low"

    X = monthly["month"].values.reshape(-1, 1)
    y = monthly["amount"].values

    model = LinearRegression()
    model.fit(X, y)

    next_month = int(monthly["month"].max()) + 1
    if next_month > 12:
        next_month = 1

    predicted = float(model.predict([[next_month]])[0])
    predicted = max(0, predicted)
    average = float(y.mean())

    # R² as a rough confidence proxy
    r2 = model.score(X, y)
    if r2 >= 0.85:
        confidence = "High (85%+)"
    elif r2 >= 0.6:
        confidence = "Medium (~70%)"
    else:
        confidence = "Low (<60%)"

    slope = model.coef_[0]
    pct_change = ((predicted - average) / average * 100) if average else 0

    if slope > 50:
        trend = "increasing"
        rec = f"⚠️ Spending is trending up by ₹{slope:.0f}/month. Consider cutting discretionary expenses."
    elif slope < -50:
        trend = "decreasing"
        rec = f"✅ Great job! Spending is trending down by ₹{abs(slope):.0f}/month. Keep it up."
    else:
        trend = "stable"
        rec = "📊 Spending is fairly stable. Maintain your current budget."

    if abs(pct_change) > 20:
        rec += f" Predicted change: {pct_change:+.1f}% vs your average."

    return predicted, average, rec, confidence


def detect_anomalies(expenses: List[ExpenseItem], threshold: float = 2.0) -> List[AnomalyItem]:
    """Flag expenses whose monthly total is more than `threshold` std deviations from the mean."""
    monthly = aggregate_monthly(expenses)
    if len(monthly) < 3:
        return []

    mean = monthly["amount"].mean()
    std = monthly["amount"].std()
    if std == 0:
        return []

    anomalies = []
    for _, row in monthly.iterrows():
        z = (row["amount"] - mean) / std
        if abs(z) >= threshold:
            # find a representative category for this month
            df = pd.DataFrame([e.model_dump() for e in expenses])
            month_df = df[df["month"] == row["month"]]
            top_cat = month_df.groupby("category")["amount"].sum().idxmax() if not month_df.empty else "Unknown"
            anomalies.append(
                AnomalyItem(month=int(row["month"]), amount=float(row["amount"]), category=top_cat, z_score=round(float(z), 2))
            )

    return anomalies


def category_breakdown(expenses: List[ExpenseItem]) -> dict:
    if not expenses:
        return {}
    df = pd.DataFrame([e.model_dump() for e in expenses])
    breakdown = df.groupby("category")["amount"].sum().to_dict()
    return {k: round(v, 2) for k, v in breakdown.items()}
