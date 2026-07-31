from app.models import Product
from sqlalchemy.orm import Session


def get_products(db: Session):
    return db.query(Product).all()