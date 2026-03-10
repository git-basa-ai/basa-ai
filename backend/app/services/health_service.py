from backend.app.core.config import get_settings
from backend.app.core.database import mongo_manager
from backend.app.schemas.health import HealthResponse


async def build_health_response() -> HealthResponse:
    settings = get_settings()
    database_connected = await mongo_manager.ping()
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        environment=settings.environment,
        database=mongo_manager.database_name,
        database_connected=database_connected,
    )
