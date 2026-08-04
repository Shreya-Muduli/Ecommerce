from sqlalchemy import Column, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.database import Base


class ProductImage(Base):
    __tablename__ = "product_images"

    id = Column(Integer, primary_key=True, index=True)

    product_id = Column(
        Integer,
        ForeignKey("products_product.id"),
        nullable=False
    )

    image_url = Column(
        String,
        nullable=False
    )

    product = relationship(
        "Product",
        back_populates="images"
    )