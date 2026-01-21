from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os, json, re
from google import genai

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
if not API_KEY:
    raise RuntimeError("GEMINI_API_KEY missing")

client = genai.Client(api_key=API_KEY)

app = FastAPI(title="Symptom Analyzer AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Request(BaseModel):
    text: str

@app.post("/analyze")
def analyze(req: Request):
    prompt = f"""
You MUST reply with ONLY valid JSON.
NO markdown.
NO explanations.
NO text before or after JSON.

JSON FORMAT:
{{
  "riskLevel": "Low | Moderate | High",
  "causes": ["", ""],
  "whyItHappens": ["", ""],
  "homeRemedies": ["", ""],
  "medicines": ["", ""],
  "whenToSeeDoctor": ["", ""],
  "disclaimer": "Educational only"
}}

Symptoms:
{req.text}
"""

    try:
        res = client.models.generate_content(
            model="models/gemini-flash-latest",
            contents=prompt,
        )

        raw = res.text.strip()

        # 🔒 Extract JSON safely
        match = re.search(r"\{.*\}", raw, re.S)
        if not match:
            raise ValueError("No JSON returned")

        return json.loads(match.group())

    except Exception as e:
        print("🔥 GEMINI FAILURE:", str(e))

        # REAL fallback but honest
        return {
            "riskLevel": "Unavailable",
            "causes": ["AI response parsing failed"],
            "whyItHappens": ["Gemini returned non-JSON output"],
            "homeRemedies": ["Retry after a few seconds"],
            "medicines": ["Consult pharmacist if needed"],
            "whenToSeeDoctor": ["If symptoms worsen"],
            "disclaimer": "Educational only"
        }
