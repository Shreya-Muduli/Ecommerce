from app.database import Base
from sqlalchemy import Column, ForeignKey, Integer
from sqlalchemy.orm import relationship


class CartItem(Base):
    __tablename__ = "cart_items"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    product_id = Column(Integer, ForeignKey("products_product.id"))

    quantity = Column(Integer, default=1)

    user = relationship("User", back_populates="cart_items")

    product = relationship("Product", back_populates="cart_items")