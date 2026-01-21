import os
from dotenv import load_dotenv
import google.genai as genai

load_dotenv()

print("API KEY:", os.getenv("GEMINI_API_KEY"))

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

response = client.models.generate_content(
    model="models/gemini-flash-latest",
    contents="Say hello in one short sentence"
)

print(response.text)
