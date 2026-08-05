import os

from app.database import Base, engine

# from app.models.cart import CartItem
# from app.models.category import Category
# from app.models.order import Order
# from app.models.order_item import OrderItem
# from app.models.product import Product
# from app.models.user import User
from app.models import *
from app.models.product_image import ProductImage
from app.routers import categories
from app.routers.auth import router as auth_router
from app.routers.cart import router as cart_router
from app.routers.orders import router as order_router
from app.routers.products import router as product_router
from app.routers.reviews import router as review_router
from app.routers.wishlist import router as wishlist_router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from scalar_fastapi import get_scalar_api_reference

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="E-Commerce API",
    version="1.0.0",
)

os.makedirs("uploads", exist_ok=True)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://spiffy-maamoul-aec355.netlify.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)

app.include_router(order_router)
app.include_router(categories.router)
app.include_router(product_router)
app.include_router(cart_router)
app.include_router(auth_router)
app.include_router(review_router)
app.include_router(wishlist_router)

@app.get("/")
def home():
    return {"message": "Welcome to E-Commerce API"}


@app.get("/scalar", include_in_schema=False)
async def scalar_html():
    return get_scalar_api_reference(
        openapi_url=app.openapi_url,
        title=app.title,
    )

