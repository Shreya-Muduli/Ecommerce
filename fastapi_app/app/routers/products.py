from app.crud import get_products
from app.database import get_db
from app.schemas import Product, ProductCreate
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

router = APIRouter()

@router.get("/products", response_model=list[Product])
def read_products(db: Session = Depends(get_db)):
    return get_products(db)