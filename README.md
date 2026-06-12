# 🚀 AI ResumeScan

### Transform Your Resume Into an Interview Magnet

AI ResumeScan is an intelligent resume analysis platform that helps job seekers understand how recruiters and Applicant Tracking Systems (ATS) evaluate their resumes.

Upload your resume, receive an ATS score, identify missing keywords, discover weak sections, and get actionable recommendations powered by AI.

---

## 🎯 Why AI ResumeScan?

More than 75% of resumes are filtered out before they ever reach a recruiter.

AI ResumeScan helps candidates:

* Understand ATS compatibility
* Improve resume quality
* Identify missing keywords
* Strengthen project and experience sections
* Increase interview opportunities

Instead of guessing what recruiters want, users receive data-driven insights and practical recommendations.

---

## ✨ Core Features

### 📄 Smart Resume Analysis

Upload your resume and receive a detailed evaluation across multiple categories:

* Technical Skills
* Projects
* Work Experience
* Communication
* Resume Structure
* ATS Readiness

---

### 📊 ATS Compatibility Score

Get a comprehensive ATS score that reflects how well your resume aligns with modern hiring systems.

---

### 🔍 Missing Keyword Detection

Identify important industry keywords that are absent from your resume and learn how to incorporate them naturally.

---

### 💡 AI-Powered Suggestions

Receive personalized recommendations such as:

* Weak bullet point improvements
* Resume content enhancements
* Action verb replacements
* Achievement-focused rewrites

---

### 📈 Recruiter-Level Feedback

The analysis is designed to mimic the evaluation process used by recruiters and hiring managers.

---

### 🔐 Secure Authentication

* JWT Authentication
* Protected Routes
* Secure Password Hashing
* User-Specific Resume History

---

### 📚 Resume History

Access and review previously analyzed resumes from your dashboard.

---

## 🏗️ System Architecture

Frontend → Express API → AI Engine → Resume Analysis → MongoDB Storage

```text
User
 ↓
React Frontend
 ↓
Node.js + Express
 ↓
PDF Processing Engine
 ↓
Groq AI (Llama 3.3 70B)
 ↓
MongoDB Database
```

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router
* Axios
* Lucide Icons

### Backend

* Node.js
* Express.js
* JWT Authentication
* Multer
* PDF Processing

### Database

* MongoDB
* Mongoose

### Artificial Intelligence

* Groq API
* Llama 3.3 70B Versatile

---

## ⚡ Getting Started

### Clone Repository

```bash
git clone https://github.com/yourusername/ai-resumescan.git

cd ai-resumescan
```

### Backend Setup

```bash
cd server

npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GROQ_API_KEY=your_groq_api_key
```

Run Backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client

npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000
```

Run Frontend

```bash
npm run dev
```

---

## 📸 Screenshots

### Landing Page

Add screenshot here

### Resume Analysis Dashboard

Add screenshot here

### AI Feedback Report

Add screenshot here

---

## 🔮 Upcoming Features

* Job Description Matching
* Resume Builder
* Cover Letter Generator
* LinkedIn Profile Analysis
* AI Interview Preparation
* Resume Version Comparison
* Multi-Resume Benchmarking

---

## 📈 Project Highlights

* Full MERN Stack Application
* Secure JWT Authentication
* PDF Resume Parsing
* AI-Powered ATS Evaluation
* Responsive Design
* RESTful API Architecture
* Cloud Deployment Ready

---

## 👨‍💻 Author

Hemant Tomar

Full Stack Developer 

---

## ⭐ Support

If you found this project useful, consider giving it a star.

It helps others discover the project and motivates future improvements.
