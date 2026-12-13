
import httpx

from app.core.settings import settings


async def search_backend(endpoint: str, params: dict | None = None) -> dict:
    """
    Send a GET request to the SmartBus Node.js backend.
    """

    url = f"{settings.node_backend_url.rstrip('/')}/{endpoint.lstrip('/')}"

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(url, params=params)

            response.raise_for_status()

            return response.json()

    except httpx.HTTPError:
        return {
            "success": False,
            "message": "The SmartBus backend is currently unavailable.",
            "data": None,
        }
