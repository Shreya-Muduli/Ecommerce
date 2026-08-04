import os
import shutil

from app.auth.dependencies import get_current_user
from app.database import get_db
from app.models.product import Product as ProductModel
from app.models.product_image import ProductImage
from app.models.review import Review
from app.models.user import User
from app.schemas.product import Product, ProductCreate
from app.schemas.product_image import ProductImageResponse
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy import func
from sqlalchemy.orm import Session

router = APIRouter(
    prefix="/products",
    tags=["Products"]
)


@router.get("/", response_model=list[Product])
def get_products(db: Session = Depends(get_db)):
    products = db.query(ProductModel).all()

    result = []

    for product in products:
        avg_rating = (
            db.query(func.avg(Review.rating))
            .filter(Review.product_id == product.id)
            .scalar()
        )

        result.append({
            "id": product.id,
            "name": product.name,
            "description": product.description,
            "price": product.price,
            "stock": product.stock,
            "image": product.image,
            "category_id": product.category_id,
            "average_rating": round(avg_rating, 1) if avg_rating else 0
        })

    return result


@router.get("/{product_id}", response_model=Product)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = (
        db.query(ProductModel)
        .filter(ProductModel.id == product_id)
        .first()
    )

    if product is None:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    avg_rating = (
        db.query(func.avg(Review.rating))
        .filter(Review.product_id == product.id)
        .scalar()
    )

    return {
        "id": product.id,
        "name": product.name,
        "description": product.description,
        "price": product.price,
        "stock": product.stock,
        "image": product.image,
        "category_id": product.category_id,
        "average_rating": round(avg_rating, 1) if avg_rating else 0
    }


@router.post("/", response_model=Product)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    db_product = ProductModel(**product.model_dump())

    db.add(db_product)
    db.commit()
    db.refresh(db_product)

    return db_product


@router.post(
    "/{product_id}/images",
    response_model=ProductImageResponse
)
def upload_product_image(
    product_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    product = db.query(ProductModel).filter(
        ProductModel.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    os.makedirs("uploads", exist_ok=True)

    file_path = f"uploads/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    image = ProductImage(
        product_id=product_id,
        image_url=file_path
    )

    db.add(image)
    db.commit()
    db.refresh(image)

    return image


@router.delete("/images/{image_id}")
def delete_product_image(
    image_id: int,
    db: Session = Depends(get_db)
):
    image = db.query(ProductImage).filter(
        ProductImage.id == image_id
    ).first()

    if not image:
        raise HTTPException(
            status_code=404,
            detail="Image not found"
        )

    file_path = image.image_url.lstrip("/")

    if os.path.exists(file_path):
        os.remove(file_path)

    db.delete(image)
    db.commit()

    return {
        "message": "Image deleted successfully"
    }

@router.patch("/{product_id}/stock")
def update_stock(
    product_id: int,
    quantity: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(
            status_code=403,
            detail="Admins only"
        )

    product = db.query(ProductModel).filter(
        ProductModel.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    if quantity < 0:
        raise HTTPException(
            status_code=400,
            detail="Stock cannot be negative"
        )

    product.stock = quantity

    db.commit()
    db.refresh(product)

    return {
        "message": "Stock updated successfully",
        "stock": product.stock
    }