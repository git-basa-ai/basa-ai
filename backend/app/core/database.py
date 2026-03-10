from motor.motor_asyncio import AsyncIOMotorClient

from backend.app.core.config import get_settings


class MongoManager:
    def __init__(self) -> None:
        self._client: AsyncIOMotorClient | None = None
        self._settings = get_settings()

    async def connect(self) -> None:
        if self._client is None:
            self._client = AsyncIOMotorClient(
                self._settings.mongodb_uri,
                serverSelectionTimeoutMS=1500,
            )

    async def close(self) -> None:
        if self._client is not None:
            self._client.close()
            self._client = None

    async def ping(self) -> bool:
        if self._client is None:
            await self.connect()

        if self._client is None:
            return False

        try:
            await self._client.admin.command("ping")
            return True
        except Exception:
            return False

    @property
    def database_name(self) -> str:
        return self._settings.mongodb_database


mongo_manager = MongoManager()
