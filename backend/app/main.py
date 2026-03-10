from contextlib import asynccontextmanager
import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.router import api_router
from backend.app.core.config import get_settings
from backend.app.core.database import mongo_manager
from backend.app.services.health_service import build_health_response

logger = logging.getLogger(__name__)
settings = get_settings()


@asynccontextmanager
async def lifespan(_: FastAPI):
    try:
        await mongo_manager.connect()
    except Exception as exc:
        logger.warning("MongoDB initialization skipped: %s", exc)
    yield
    await mongo_manager.close()


app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    lifespan=lifespan,
    summary="Backend foundation for BasaAI literacy workflows.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.api_v1_prefix)


@app.get("/", tags=["system"])
async def root():
    return {
        "message": "BasaAI backend foundation is running.",
        "health_url": f"{settings.api_v1_prefix}/health",
    }


@app.get("/health", tags=["system"])
async def health():
    return await build_health_response()
