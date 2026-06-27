# SmartExpense — Backend

Python FastAPI backend with Scikit-learn ML predictions for SmartExpense.

## Prerequisites

- Python 3.8+
- pip

## Install Dependencies

```bash
# 1. Create a virtual environment
python -m venv venv

# 2. Activate it
# Windows:
venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# 3. Install packages
pip install -r requirements.txt
```

## Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

`.env` contents:

```env
SECRET_KEY=your-secret-key-here
FRONTEND_URL=http://localhost:5173
```

## Run Development Server

```bash
uvicorn main:app --reload
```

API runs at **http://localhost:8000**

## Run on a Custom Port

```bash
uvicorn main:app --reload --port 8080
```

## Run in Production Mode

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

## View Auto-generated API Docs

Open in browser after starting the server:

- Swagger UI: **http://localhost:8000/docs**
- ReDoc: **http://localhost:8000/redoc**

## Run Tests

```bash
pytest
```

## Deploy to Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set **Start Command**:
   ```
   uvicorn main:app --host 0.0.0.0 --port $PORT
   ```
5. Add environment variables in the Render dashboard
6. Deploy

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Health check |
| POST | `/predict` | Get ML spending prediction |
| POST | `/anomalies` | Detect spending anomalies |
| GET | `/docs` | Swagger UI |
| GET | `/redoc` | ReDoc UI |

### POST `/predict` — Example

Request:
```json
{
  "expenses": [
    { "month": 1, "amount": 5000, "category": "Food" },
    { "month": 2, "amount": 6500, "category": "Food" },
    { "month": 3, "amount": 7200, "category": "Transport" }
  ]
}
```

Response:
```json
{
  "predicted_amount": 8100.00,
  "average_spending": 6233.33,
  "recommendation": "⚠️ Spending is trending up by ₹1100/month. Consider cutting discretionary expenses.",
  "confidence": "High (85%+)",
  "trend": "increasing",
  "category_breakdown": { "Food": 11500.0, "Transport": 7200.0 }
}
```

## Project Structure

```
backend/
├── main.py              # Entry point (uvicorn target)
├── requirements.txt     # Python dependencies
├── .env.example         # Environment variable template
└── app/
    ├── __init__.py
    ├── main.py          # FastAPI app + CORS middleware
    ├── routes.py        # /predict and /anomalies endpoints
    ├── ml_model.py      # Linear Regression + anomaly detection
    ├── models.py        # Pydantic request/response models
    └── config.py        # App settings (pydantic-settings)
```

## Tech Stack

| Package | Purpose |
|---|---|
| FastAPI | Web framework |
| Uvicorn | ASGI server |
| Scikit-learn | Linear Regression model |
| Pandas | Data aggregation |
| NumPy | Numerical operations |
| Pydantic v2 | Request/response validation |
| python-dotenv | Environment variable loading |
