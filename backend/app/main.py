from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os


app = FastAPI()

app.mount("/static", StaticFiles(directory="static/static"), name="static")



@app.get("/")
async def serve_react_app():
    return FileResponse("static/index.html")

# Example API route
@app.get("/api/weather")
async def get_weather():
    return {"temperature": 22, "condition": "Sunny"}

