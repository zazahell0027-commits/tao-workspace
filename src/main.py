from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from routes import api

app = FastAPI()
app.include_router(api.router)

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get('/health')
def health_check():
    return {'status': 'ok'}