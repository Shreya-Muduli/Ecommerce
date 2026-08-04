from pydantic import BaseModel


class ProductBase(BaseModel):
    name: str
    description: str
    price: float
    stock: int
    image: str
    category_id: int | None = None


class ProductCreate(ProductBase):
    pass


class Product(ProductBase):
    id: int
    average_rating: float = 0

    class Config:
        from_attributes = True