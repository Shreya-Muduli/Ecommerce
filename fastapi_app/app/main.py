from app.routers.products import router as product_router
from fastapi import FastAPI
from scalar_fastapi import get_scalar_api_reference

app = FastAPI(
    title="E-Commerce API",
    version="1.0.0",
    docs_url=None,     # Disable Swagger
    redoc_url=None     # Disable ReDoc
)

app.include_router(product_router)


@app.get("/")
def home():
    return {"message": "Welcome to E-Commerce API"}


@app.get("/scalar", include_in_schema=False)
async def scalar_html():
    return get_scalar_api_reference(
        openapi_url=app.openapi_url,
        title=app.title,
    )