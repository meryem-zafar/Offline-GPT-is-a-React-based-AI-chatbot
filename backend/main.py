from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response
import base64
import requests
from requests.exceptions import RequestException

AI_SERVICE_URL = "http://127.0.0.1:11434/api/generate"

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home Route
@app.get("/")
def home():
    return {
        "message": "AI Brain Backend Running"
    }


@app.get("/favicon.ico")
def favicon():
    png_base64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg=="
    return Response(content=base64.b64decode(png_base64), media_type="image/png")

# Chat Route
@app.get("/chat")
def chat(prompt: str):
    if not prompt or not prompt.strip():
        return JSONResponse(
            status_code=400,
            content={"detail": "Prompt cannot be empty"}
        )
    
    try:
        # Make request to AI service
        response = requests.post(
            AI_SERVICE_URL,
            json={
                "model": "gemma:2b",
                "prompt": prompt,
                "stream": False
            },
            timeout=180
        )

        # Check for HTTP errors
        response.raise_for_status()

        # Parse JSON response
        try:
            result = response.json()
        except ValueError as e:
            return JSONResponse(
                status_code=502,
                content={
                    "detail": f"Invalid JSON from AI service: {str(e)}",
                    "response": response.text[:500]
                }
            )

        # Extract response text
        response_text = result.get("response", "")
        if not response_text:
            return JSONResponse(
                status_code=502,
                content={
                    "detail": "AI service returned empty response",
                    "raw_response": result
                }
            )

        return {
            "response": response_text
        }

    except requests.exceptions.Timeout:
        return JSONResponse(
            status_code=504,
            content={
                "detail": "AI service request timed out. The model may be processing slowly.",
                "hint": "Try again or use a shorter prompt"
            }
        )
    
    except requests.exceptions.ConnectionError as e:
        return JSONResponse(
            status_code=502,
            content={
                "detail": "Cannot connect to AI service at http://127.0.0.1:11434",
                "error": str(e),
                "hint": "Make sure Ollama is running and listening on port 11434"
            }
        )
    
    except requests.exceptions.RequestException as e:
        return JSONResponse(
            status_code=502,
            content={
                "detail": "AI service request failed",
                "error": str(e)
            }
        )

    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={
                "detail": "Unexpected server error",
                "error": str(e)
            }
        )