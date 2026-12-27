import platform

from fastapi import FastAPI

# FastAPI app object. Uvicorn (the server) runs this.
app = FastAPI(title="AI Video Editor - AI Service", version="0.1.0")


# No CORS setup needed: the browser never talks to this service,
# only the Node server does.
@app.get("/health")
def health():
    # FastAPI converts the returned dict to JSON automatically.
    return {
        "status": "ok",
        "service": "ai-service",
        "python": platform.python_version(),
    }