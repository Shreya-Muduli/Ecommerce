from app.database import Base
from sqlalchemy import Column, Float, ForeignKey, Integer
from sqlalchemy.orm import relationship


class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)

    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)

    product_id = Column(Integer, ForeignKey("products_product.id"), nullable=False)

    quantity = Column(Integer, nullable=False)

    price = Column(Float, nullable=False)

    order = relationship("Order", back_populates="items")

    product = relationship("Product", back_populates="order_items")