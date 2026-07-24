from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import google.generativeai as genai
import fitz  # PyMuPDF
import os

load_dotenv()

print("API Key:", os.getenv("GEMINI_API_KEY")[:10])

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel(
    "gemini-2.0-flash",
    generation_config={
        "temperature": 0
    }
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://ai-resume-analyzer-bay-ten.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "AI Resume Analyzer Backend is Running 🚀"}


@app.post("/analyze")
async def analyze_resume(file: UploadFile = File(...)):

    # Check PDF
    if not file.filename.endswith(".pdf"):
        return {"error": "Please upload a PDF file."}

    # Read PDF
    pdf_bytes = await file.read()

    pdf = fitz.open(stream=pdf_bytes, filetype="pdf")

    resume_text = ""

    for page in pdf:
        resume_text += page.get_text()

    prompt = f"""
You are an ATS Resume Expert.

Analyze the resume using a fixed ATS scoring system.

Calculate ATS score based on:

- Skills match: 30 points
- Projects and experience: 25 points
- Education: 15 points
- Resume formatting: 15 points
- ATS keywords compatibility: 15 points

The same resume should receive the same ATS score every time.

Return ONLY valid JSON.

Structure:

{{
"ats_score":0,
"summary":"",
"strengths":[],
"weaknesses":[],
"missing_skills":[],
"recommended_roles":[]
}}

Resume:

{resume_text}
"""

    response = model.generate_content(prompt)

    return {
        "analysis": response.text
    }