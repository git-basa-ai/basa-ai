from fastapi import APIRouter

from backend.app.schemas.health import HealthResponse
from backend.app.services.health_service import build_health_response

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
async def get_health() -> HealthResponse:
    return await build_health_response()
