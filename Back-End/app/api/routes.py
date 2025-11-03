from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from sqlalchemy import text

from app.db.session import get_db


router = APIRouter()


@router.get("/health", tags=["health"]) 
def health() -> dict:
    return {"status": "ok"}


@router.get("/version", tags=["meta"]) 
def version() -> dict:
    return {"service": "Local Services Platform API", "version": "1.0.0"}


@router.get("/db/ping", tags=["health"]) 
def db_ping(db: Session = Depends(get_db)) -> dict:
    db.execute(text("SELECT 1"))
    return {"db": "ok"}


# ----- Recommenders (stubs) -----
@router.post("/recommender/quantity", tags=["recommender"]) 
def recommend_quantity(payload: dict) -> dict:
    sku = payload.get("sku", "SKU-001")
    demand = payload.get("recentDemand", 42)
    return {"sku": sku, "recommendedOrderQty": int(demand) + 10}


@router.post("/recommender/product", tags=["recommender"]) 
def recommend_product(payload: dict) -> dict:
    user_id = payload.get("userId", "u-1")
    return {"userId": user_id, "recommendations": [
        {"sku": "SKU-ALPHA", "score": 0.92},
        {"sku": "SKU-BETA", "score": 0.87},
        {"sku": "SKU-GAMMA", "score": 0.79},
    ]}


@router.post("/recommender/pricing", tags=["recommender"]) 
def recommend_pricing(payload: dict) -> dict:
    price = float(payload.get("currentPrice", 19.99))
    elasticity = float(payload.get("priceElasticity", -1.2))
    suggested = max(0.01, round(price * (1 + (elasticity * -0.05)), 2))
    return {"suggestedPrice": suggested}


# ----- File upload (stub) -----
@router.post("/upload/csv", tags=["data"]) 
async def upload_csv(file: UploadFile = File(...)) -> dict:
    # NOTE: parse with pandas or csv later. For now return simple metadata
    content = await file.read()
    num_bytes = len(content)
    return {"filename": file.filename, "sizeBytes": num_bytes, "status": "received"}


# ----- Chatbot (stub) -----
@router.post("/chat", tags=["chat"]) 
def chatbot(payload: dict) -> dict:
    message = (payload.get("message") or "").strip()
    if not message:
        return {"reply": "Hello! Ask me about your products, pricing or inventory."}
    return {"reply": f"You said: '{message}'. AI-powered response coming soon."}


