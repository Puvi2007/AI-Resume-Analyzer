<div align="center">
  <h1>🚀 AI Resume Analyzer (ResumeIQ)</h1>
  <p>A full-stack web platform built to evaluate your resume against job descriptions using custom keyword matching and textual analysis.</p>
</div>

---

## 📖 Table of Contents
- [Project Overview](#project-overview)
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Core Features](#core-features)
- [How It Works (Algorithm)](#how-it-works-algorithm)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Project Directory Structure](#project-directory-structure)
- [Setup & Installation](#setup--installation)

---

## 🔍 Project Overview
**ResumeIQ** is an advanced AI-powered Resume Analyzer that allows job seekers to compare their resumes against targeted job descriptions. By uploading a `.pdf` or `.docx` file, the system extracts the text, analyzes keyword intersections, and calculates an **ATS (Applicant Tracking System) Score**. 

Beyond scoring, ResumeIQ provides actionable insights by pinpointing precisely which critical keywords are missing and offering targeted suggestions to improve the resume's match rate.

---

## 🛠️ Architecture & Tech Stack

This project is built using a decoupled architecture, separating the client-side UI from the robust backend services. 

### Frontend: Django Client
*   **Framework**: Django
*   **UI/Rendering**: Django Templates (HTML/CSS)
*   **Client-Side Logic**: Vanilla JavaScript utilizing the native `fetch` API for async communications with the Node.js backend.
*   **Routing**: Django URL dispatcher handling navigation (`/`, `/login`, `/upload`, `/history`, etc.)

### Backend: Node.js API
*   **Runtime/Framework**: Node.js & Express.js
*   **File Parsing**: `pdf-parse` (for PDFs) and `mammoth` (for DOCX files).
*   **Upload Handling**: `multer` middleware for handling `multipart/form-data`.
*   **CORS**: Configured to accept cross-origin requests from the Django frontend.

### Database: MySQL
*   **Database Engine**: MySQL Server
*   **ORM**: `sequelize` (Synchronizes schemas automatically upon backend startup).

---

## ✨ Core Features

1. **User Authentication System**: Complete registration and login system. Users can securely create an account to track their resume progress.
2. **Multi-format Document Parsing**: Flawlessly extracts text from the two most popular resume formats: `.pdf` and `.docx`.
3. **Smart Keyword Matching Algorithm**: Intelligently cleanses text, removes stop words, and compares unique keywords.
4. **Actionable Suggestions**: The system dynamically generates suggestions like "Add more relevant skills" or "Include measurable achievements" depending on the calculated score.
5. **Historical Tracking**: Every analyzed resume is saved to the user's dashboard, allowing them to review past scores and missing keywords at any time.

---

## 🧠 How It Works (Algorithm)

The core analysis occurs in the `keywordMatcher.js` utility:
1. **Extraction**: Both the extracted `resumeText` and the `jobDescription` are broken down into arrays of individual lowercase words.
2. **Filtration**: Common stop words (e.g., "a", "the", "and", "but") are completely stripped out to ensure only substantive keywords remain.
3. **Intersection**: The algorithm calculates the intersection of keywords found in the resume vs. those required by the job description.
4. **Scoring**: `(Matched Keywords / Total JD Keywords) * 100` = **ATS Score**.
5. **Feedback Loop**: Missing keywords are aggregated and returned along with dynamically generated suggestions based on score thresholds (<40%, <75%, >75%).

---

## 🗄️ Database Schema

The database consists of two core tables, linked via a foreign key relationship.

### `User` Table
| Column | Type | Attributes |
| :--- | :--- | :--- |
| `id` | INTEGER | Primary Key, Auto Increment |
| `name` | STRING | Not Null |
| `email` | STRING | Not Null, Unique |
| `password` | STRING | Not Null |

### `Resume` Table
| Column | Type | Attributes |
| :--- | :--- | :--- |
| `id` | INTEGER | Primary Key, Auto Increment |
| `userId` | INTEGER | Foreign Key (References `User.id`) |
| `name` | STRING | Not Null |
| `resumeText` | TEXT | Not Null |
| `jobDescription` | TEXT | Not Null |
| `score` | FLOAT | Not Null |
| `missingKeywords`| TEXT | Stores stringified JSON array |

---

## 🔌 API Endpoints (Node.js)

The backend provides a RESTful JSON API located at `http://localhost:5000/api/`.

| Method | Endpoint | Description | Payload | Response |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user | `{ name, email, password }` | `{ success, userId, name }` |
| `POST` | `/auth/login` | Authenticate an existing user | `{ email, password }` | `{ success, userId, name }` |
| `POST` | `/upload` | Extract text from file | `multipart/form-data` (file) | `{ success, resumeText }` |
| `POST` | `/analyze` | Analyze & Save to DB | `{ userId, name, resumeText, jobDescription }` | `{ success, score, missingKeywords, suggestions, resumeId }` |
| `GET`  | `/history/:userId` | Retrieve user's past analyses | URL Param: `userId` | `{ success, resumes: [...] }` |

---

## 📂 Project Directory Structure

```text
ai-resume-analyzer/
│
├── django_frontend/                 # The Client-Side Application
│   ├── analyzer_app/                # Main Django Application
│   │   ├── static/                  # CSS, JS, Fonts, Images
│   │   ├── templates/analyzer_app/  # HTML Templates
│   │   │   ├── base.html            # Master layout
│   │   │   ├── home.html            # Landing page
│   │   │   ├── upload.html          # File upload UI
│   │   │   ├── result.html          # ATS Score display UI
│   │   │   ├── history.html         # Dashboard UI
│   │   │   └── login/register.html  # Authentication UIs
│   │   ├── views/                   # Template & routing logic
│   │   └── urls.py                  # Django route definitions
│   │
│   ├── resume_project/              # Django Settings Module
│   │   ├── settings.py              # Configuration & App Registry
│   │   └── urls.py                  # Project level URLs
│   │
│   └── requirements.txt             # Python dependencies list
│
└── node_backend/                    # The Server-Side API
    ├── config/                      
    │   └── db.js                    # Sequelize MySQL configuration
    ├── controllers/                 
    │   ├── authController.js        # Logic for /auth routes
    │   ├── uploadController.js      # Logic for file parsing
    │   ├── analyzeController.js     # Logic for saving analysis
    │   └── historyController.js     # Logic for retrieving user history
    ├── models/                      
    │   ├── User.js                  # User schema definition
    │   └── Resume.js                # Resume schema definition
    ├── routes/                      
    │   ├── authRoute.js             # Express routes for auth
    │   ├── uploadRoute.js           # Express routes for upload
    │   ├── analyzeRoute.js          # Express routes for analyze
    │   └── historyRoute.js          # Express routes for history
    ├── utils/                       
    │   ├── extractText.js           # pdf-parse / mammoth wrappers
    │   └── keywordMatcher.js        # The core algorithm logic
    ├── .env                         # Environment variables
    ├── server.js                    # Main Entry point (app.listen)
    └── package.json                 # Node dependencies list
```

---

## 🚀 Setup & Installation

### Prerequisites
*   **Node.js**: v14.0 or higher
*   **Python**: 3.8 or higher
*   **MySQL Server**: Running locally or remotely

### 1. Database Setup
Ensure you have a MySQL server running. Create an empty database for the project:
```sql
CREATE DATABASE resumeiq_db;
```

### 2. Backend Setup (Node.js)
Open a terminal and navigate to the backend directory:
```bash
cd ai-resume-analyzer/node_backend
```
Install the NPM packages:
```bash
npm install
```
Create a `.env` file in the `node_backend` root and add your MySQL credentials:
```env
PORT=5000
DB_NAME=resumeiq_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
```
Start the development server. Sequelize will automatically create the required tables on the first run.
```bash
npm run dev
```
*The server will listen on `http://localhost:5000`.*

### 3. Frontend Setup (Django)
Open a new terminal and navigate to the frontend directory:
```bash
cd ai-resume-analyzer/django_frontend
```
Create and activate a virtual environment:
```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On Mac/Linux
python3 -m venv venv
source venv/bin/activate
```
Install the Python dependencies:
```bash
pip install -r requirements.txt
```
*(Optional)* Apply Django's default internal migrations (for admin/sessions):
```bash
python manage.py migrate
```
Start the Django frontend client:
```bash
python manage.py runserver
```
*Access the application at `http://127.0.0.1:8000` in your browser.*
