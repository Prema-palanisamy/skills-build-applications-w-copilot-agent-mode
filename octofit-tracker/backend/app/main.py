from fastapi import FastAPI

app = FastAPI(title="Octofit API")


@app.get("/")
def root() -> dict[str, str]:
    return {
        "message": "Octofit API is running",
        "health": "/api/health",
    }


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
