# ⚖️ NyayaPath AI
### AI-Powered Legal Information & Rights Assistance Platform

NyayaPath AI is an AI-powered legal information platform designed to help people understand their basic legal rights, identify possible legal issues, and explore appropriate actions under Indian law.

The platform uses Google's Gemini AI to understand legal queries written in English, Hindi, and Hinglish and provides easy-to-understand legal information.

## 🚀 Project Overview

Understanding legal rights and procedures can be difficult for ordinary citizens. Many people do not know which laws may apply to their situation or where they should seek assistance.

NyayaPath AI aims to simplify access to legal information through an interactive AI-based platform.

Users can describe their problems in natural language and receive relevant legal categories, explanations, possible action steps, and complaint assistance.

## ✨ Key Features

### 1. AI Legal Assistant
- Understands legal problems written in natural language.
- Supports English, Hindi, and Hinglish.
- Identifies relevant legal categories.
- Provides AI-generated explanations and possible action steps.
- Asks follow-up questions when additional information is required.

### 2. Legal Issue Classification
Identifies possible legal categories from the user's description.

Supported categories include:
- Education Rights
- Consumer Rights
- Cyber Crime
- Women Rights
- Child Rights
- Labour & Employment
- Property Rights
- Family & Marriage
- Government Services
- Fundamental Rights
- Criminal Law
- Legal Aid

### 3. Complaint Generator
- Generates structured formal complaint drafts.
- Accepts user details, complaint authority, and issue description.
- Supports English, Hindi, and Hinglish.
- Helps users prepare complaint content.

### 4. User Authentication
- User registration and login.
- Password hashing.
- JWT-based authentication.
- Protected API routes.

### 5. Legal Resources
- Access to relevant legal information.
- Links to official Indian government legal resources.
- Legal aid information.

### 6. Document Analyzer (Upcoming)
- PDF and image document upload.
- AI-based document summarization.
- Identification of important clauses and possible legal concerns.
- Suggested next steps.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| AI Integration | Google Gemini API |
| Authentication | JWT, bcrypt |
| API Communication | REST API |
| Development Tools | VS Code, Git, GitHub |

## 🏗️ Project Architecture

```text
NyayaPath-AI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Auth.jsx
│   │   └── index.css
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── data/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/jyanti-cell/NyayaPath-AI.git
cd NyayaPath-AI
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
GEMINI_FALLBACK_MODEL=gemini-3.5-flash-lite
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend connection |
| POST | `/api/classify` | Classify legal issues |
| POST | `/api/draft` | Generate complaint drafts |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/profile` | Get authenticated user profile |
| POST | `/api/documents/analyze` | Analyze uploaded documents |

## 🔐 Security

- Passwords are hashed before storage.
- JWT authentication is used for protected routes.
- API keys and database credentials are stored in environment variables.
- Sensitive configuration files are excluded from Git using `.gitignore`.

## 🔮 Future Scope

- Complete AI-based PDF and image document analysis.
- Legal query history and saved responses.
- Downloadable complaint documents.
- Improved legal database with verified legal references.
- Enhanced mobile responsiveness.
- Deployment on cloud hosting platforms.

## ⚠️ Disclaimer

NyayaPath AI provides general legal information for educational and informational purposes. It does not replace professional legal advice or establish an advocate-client relationship.

Users should verify applicable laws and consult a qualified legal professional for specific legal matters.

## 👩‍💻 Project Information

**Project Name:** NyayaPath AI  
**Domain:** Artificial Intelligence & Legal Technology  
**Project Type:** B.Tech Final Year Project  
**Repository:** [GitHub – NyayaPath AI](https://github.com/jyanti-cell/NyayaPath-AI)

---

*Built with React, Node.js, MongoDB, and Google Gemini AI.*
