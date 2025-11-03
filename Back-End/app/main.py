from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .core.config import settings
from .core.logging import configure_logging
from .api.routes import router as api_router


def create_app() -> FastAPI:

    app = FastAPI(title="Local Services Platform API", version="1.0.0")

    # Logging
    configure_logging()

    # CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_allow_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/", tags=["root"]) 
    def root() -> dict:
        return {"service": "Local Services Platform API", "version": "1.0.0"}

    # API routes
    app.include_router(api_router, prefix="/api")

    return app


app = create_app()


