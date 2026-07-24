# 🤖 AI Resume Analyzer

> An AI-powered web application that analyzes PDF resumes and provides ATS-friendly feedback using Google Gemini AI.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📖 Overview

AI Resume Analyzer is a full-stack web application that helps users improve their resumes by providing AI-generated analysis. Users can upload a PDF resume, and the application extracts the text, evaluates it using Google Gemini AI, and generates actionable feedback to improve ATS compatibility and overall quality.

---

## ✨ Features

- 📄 Upload PDF resumes
- 🤖 AI-powered resume analysis
- 📊 ATS-friendly resume evaluation
- 💡 Personalized improvement suggestions
- 🧠 Skill and keyword analysis
- 💼 Job role recommendations
- ⚡ Fast and responsive user interface

---

## 🛠 Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Axios

### Backend

- FastAPI
- Python
- Google Gemini AI
- PyMuPDF (PDF Text Extraction)

---

## 📂 Project Structure

```
AI-Resume-Analyzer
│
├── backend
│   ├── main.py
│   ├── requirements.txt
│   └── uploads
│
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── vite.config.js
│
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Madumohithreddy/ai-resume-analyzer.git
cd ai-resume-analyzer
```

---

### 2️⃣ Backend Setup

```bash
cd backend

python -m venv myenv

myenv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

```
GEMINI_API_KEY=YOUR_API_KEY
```

---

## 📷 Screenshots

### Home Page

> _(Add screenshot after deployment.)_

### Resume Analysis

> _(Add screenshot after deployment.)_

---

## 🌐 Live Demo

**Frontend**

Coming Soon

**Backend API**

Coming Soon

---

## 🚀 Future Improvements

- DOCX Resume Support
- Resume Comparison
- AI Cover Letter Generator
- Resume Keyword Optimizer
- Authentication & User Accounts
- Resume History Dashboard
- Dark Mode

---

## 👨‍💻 Author

**Madu Mohith Reddy**

- GitHub: https://github.com/Madumohithreddy

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.
