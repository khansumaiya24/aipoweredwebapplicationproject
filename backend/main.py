import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY is missing. Add it to your .env file.")

client = genai.Client(api_key=api_key)

app = FastAPI(title="AI Tone Translator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RewriteRequest(BaseModel):
    text: str
    tone: str

class RewriteResponse(BaseModel):
    rewritten_text: str

@app.get("/")
def root():
    return {"message": "AI Tone Translator backend is running"}

@app.post("/rewrite", response_model=RewriteResponse)
def rewrite_text(req: RewriteRequest):
    try:
        if not req.text.strip():
            raise HTTPException(status_code=400, detail="Text cannot be empty.")

        prompt = f"""
You are a writing assistant.

Rewrite the following text in a {req.tone} tone.

Rules:
- Keep the original meaning
- Do not add unnecessary new information
- Make the writing natural and clear
- Return only the rewritten version

Text:
{req.text}
"""

        response = client.models.generate_content(
            model="gemini-3-flash-preview",
            contents=prompt,
        )

        rewritten = response.text.strip()
        return RewriteResponse(rewritten_text=rewritten)

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
