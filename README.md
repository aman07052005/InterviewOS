<!-- INTERVIEWOS-DOCS -->

# InterviewOS - AI Career Intelligence Platform

An AI-powered interview preparation and recruitment planning platform built with self-hosted language models, adaptive interviews, hybrid RAG and persistent learning analytics.

## Key Features

- AI-powered resume and job description analysis
- Contextual interview question generation
- Adaptive AI interview simulator
- Personalized feedback and learning roadmaps
- Persistent interview history and analytics
- Hybrid semantic and keyword research retrieval
- Recruiter interview kit generation
- PDF and DOCX resume processing
- PDF report generation
- JWT-based authentication
- Dockerized deployment

## System Architecture

```mermaid
flowchart TD
    U[Student / Recruiter] --> F[React Frontend]
    F --> B[Express REST API]
    B --> A[JWT Authentication]
    B --> M[(MongoDB Atlas)]
    B --> D[Document Processing]
    B --> I[AI Intelligence Engine]
    I --> R[Hybrid RAG]
    I --> O[Ollama Server]
    R --> E[Nomic Embeddings]
    O --> Q[Qwen2.5 3B]
    E --> O
```

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas |
| Authentication | JWT |
| Language Model | Qwen2.5 3B |
| Embeddings | Nomic Embed Text |
| AI Inference | Ollama |
| Retrieval | Hybrid RAG, Cosine Similarity |
| Infrastructure | Docker |
| Document Processing | PDF-Parse, Mammoth, PDFKit |

## Engineering Highlights

- Self-hosted AI inference without paid LLM APIs
- Progressive AI generation
- Structured AI responses
- Semantic retrieval with embedding caching
- Persistent conversational state
- Private container networking
- Multi-stage Docker builds
- Non-root container execution
- Inference failure recovery

## Performance and Optimization

| Metric | Result |
|---|---|
| Optimized Docker image | 536 MB |
| Frontend npm audit vulnerabilities | 0 |
| Backend npm audit vulnerabilities | 0 |
| Unnecessary backend packages removed | 124 |
| Generative model size | 1.9 GB |
| Embedding model size | 274 MB |

## Responsible AI

AI-generated feedback is intended for educational purposes.
Recruiter interview kits support human evaluation rather
than automated hiring decisions.

Research retrieval uses a curated technical knowledge base.

## Deployment Status

- Local Docker deployment: Operational
- MongoDB Atlas connectivity: Verified
- Local AI inference: Verified
- Cloud deployment: In progress

---

## Original Project Documentation

# AI Interview Preparation Platform

An AI-powered interview preparation application that analyzes a candidate's resume, profile description, and target job description to generate a tailored interview preparation report.

## Features

- User registration and login with JWT-based authentication
- Resume upload for profile context
- AI-generated interview reports using Google's Gemini API
- Technical and behavioral interview questions with suggested answers
- Skill-gap analysis with severity levels
- Day-wise interview preparation plan
- PDF generation for generated resume/report content

## Tech Stack

**Frontend**
- React 19
- Vite
- React Router
- Sass
- Axios

**Backend**
- Node.js
- Express 5
- MongoDB and Mongoose
- JWT authentication and bcryptjs
- Google GenAI SDK
- Multer for file uploads
- Puppeteer and pdf-parse

## Project Structure

```text
AI-Interview-Preparation-Platform/
â”œâ”€â”€ Backend/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ config/
â”‚   â”‚   â”œâ”€â”€ controllers/
â”‚   â”‚   â”œâ”€â”€ middlewares/
â”‚   â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â””â”€â”€ services/
â”‚   â”œâ”€â”€ server.js
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ .env.example
â”œâ”€â”€ Frontend/
â”‚   â”œâ”€â”€ public/
â”‚   â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ vite.config.js
â”œâ”€â”€ .gitignore
â””â”€â”€ README.md
```

## Prerequisites

- Node.js (LTS recommended)
- npm
- MongoDB instance (local or hosted)
- Google GenAI API key

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/aman07052005/AI-Interview-Preparation-Platform.git
cd AI-Interview-Preparation-Platform
```

### 2. Configure the backend

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` directory using `.env.example` as a reference, then set your own values:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
GOOGLE_GENAI_API_KEY=your_google_genai_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Configure the frontend

Open a second terminal:

```bash
cd Frontend
npm install
npm run dev
```

Vite will print the local development URL in the terminal.

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `GOOGLE_GENAI_API_KEY` | API key for Google GenAI |

Never commit your real `.env` file or API keys. Use `.env.example` for documenting required variables.

## Notes

- The backend expects MongoDB to be reachable using `MONGO_URI`.
- AI report generation requires a valid Google GenAI API key.
- Configure the frontend API base URL to point to your running backend if it differs from the project's current configuration.
- Puppeteer may require additional system libraries in some Linux deployment environments.

## Future Improvements

- Add automated backend and frontend tests
- Add deployment configuration and production environment documentation
- Improve upload validation, error handling, and API documentation
- Add CI checks for linting and production builds

## Author

**Aman Yadav**

GitHub: [@aman07052005](https://github.com/aman07052005)

