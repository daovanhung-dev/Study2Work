from fastapi import FastAPI
from fastapi.responses import JSONResponse
from app.api.v1 import router
from app.service.ai.ollama_service import ai_service

app = FastAPI()


@app.get("/")
def root():
    return {
        "message": "Wellcome to AI server"
    }

app.include_router(router)


@app.get("/health/ready", tags=["health"], response_model=None)
async def health_ready() -> dict[str, str] | JSONResponse:
    """Báo sẵn sàng khi Ollama có model đã cấu hình, không lộ cấu hình upstream."""

    if not await ai_service.model_is_available():
        return JSONResponse(status_code=503, content={"status": "unavailable"})
    return {"status": "available"}
