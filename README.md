
<div align="center">

# InterviewOS

### AI-Powered Interview Intelligence & Recruitment Platform

Transform resumes and job descriptions into personalized interview preparation,
adaptive practice sessions, intelligent learning roadmaps and structured recruiter interview kits.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-Local_Inference-black?style=for-the-badge)
![Qwen](https://img.shields.io/badge/Qwen2.5-3B-8B5CF6?style=for-the-badge)
![RAG](https://img.shields.io/badge/RAG-Hybrid_Retrieval-FF6B35?style=for-the-badge)

**Full-Stack Engineering · Generative AI · Semantic Search · Adaptive Learning**

</div>

---


## Live Demo and Deployment Modes

[![Live Demo](https://img.shields.io/badge/Live_Demo-InterviewOS-16a34a?style=for-the-badge)](https://interviewos-production-6da718c7.up.railway.app/)
[![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?style=for-the-badge)](https://www.docker.com/)
[![Ollama](https://img.shields.io/badge/Local_AI-Ollama-black?style=for-the-badge)](https://ollama.com/)

### Access the Application

- **Live Demo:** [Launch InterviewOS](https://interviewos-production-6da718c7.up.railway.app/)
- **Full Local AI Version:** http://localhost:3000
- **Production Health Endpoint:** [Check Application Health](https://interviewos-production-6da718c7.up.railway.app/health)

InterviewOS supports two deployment modes: a resource-efficient public demonstration hosted on Railway and a full local AI-powered installation using Ollama.

### Local vs Cloud Feature Comparison

| Feature | Full Local Version | Public Cloud Demo |
|---|---|---|
| User authentication | Available | Available |
| MongoDB persistence | Available | Available |
| PDF and DOCX resume processing | Supported | Supported |
| Interview preparation reports | AI-enhanced | Rule-based |
| Keyword coverage analysis | Available | Available |
| Technical and behavioral questions | AI and rule-based | Rule-based |
| Contextual AI generation | Enabled | Disabled |
| Qwen2.5 3B inference | Enabled | Disabled |
| Adaptive interview practice | AI-enabled | Rule-based fallback |
| Semantic text embeddings | Enabled | Disabled |
| Research retrieval | Hybrid semantic and lexical | Lexical |
| Learning analytics | Available | Available |
| Personalized learning roadmaps | AI-enhanced | Rule-based |
| Recruiter workspace | AI and rule-based | Rule-based |
| Interview kit generation | Available | Available |
| Database readiness endpoint | Available | Available |

Feature availability reflects the configured deployment modes. Complete cloud regression testing remains pending.

### Public Cloud Deployment

The public application is hosted on Railway using a multi-stage Docker build, with MongoDB Atlas providing persistent database storage.

The deployed application operates with the following configuration:

```env
NODE_ENV=production
AI_MODE=rules
RESEARCH_EMBEDDINGS=false
```

The cloud demonstration provides the core interview preparation workflow, authentication, practice tools, learning analytics and recruiter functionality.

Due to the memory and infrastructure constraints of the current hosting environment, live LLM inference and semantic embeddings are disabled.

Reports generated in the public demonstration use deterministic application logic rather than generative AI.

### Full Local AI Deployment

The full AI-powered application runs locally using Docker and a private Ollama inference service.

```env
AI_MODE=ollama
OLLAMA_URL=http://interview-llm:11434
OLLAMA_MODEL=qwen2.5:3b
RESEARCH_EMBEDDINGS=true
OLLAMA_EMBED_MODEL=nomic-embed-text
```

The full local installation supports:

- Contextual interview question generation
- AI-powered preparation report enrichment
- Adaptive interview follow-up questions
- Context-aware interview feedback
- Hybrid retrieval-augmented generation
- Semantic similarity using text embeddings
- AI-assisted recruiter interview kit generation

The local inference engine does not require a paid external LLM API. MongoDB Atlas connectivity requires internet access.

### Engineering Experiments and Trade-offs

Several inference architectures were evaluated before selecting the current deployment strategy.

| Approach | Experimental Result |
|---|---|
| Local Qwen2.5 3B | Successful inference |
| Qwen2.5 0.5B under 1 GiB memory restriction | Successful inference but insufficient answer quality |
| Browser-based WebLLM 3B | Initial inference successful but subsequent initialization failures |
| Browser-based smaller model | Initialization unsuccessful |
| Cloud rule-based engine | Operational |

The lightweight model exhibited technical inaccuracies, repeated content and inconsistent structured output.

Browser-based inference was also evaluated using WebGPU, but repeated model initialization and GPU compatibility failures prevented reliable integration.

The current architecture prioritizes application stability, transparent fallback behavior and output quality rather than deploying an unreliable inference engine.

### Deployment Reliability

The backend implements:

- Database-first application startup
- Bounded MongoDB connection retries
- Exponential retry backoff
- Database readiness validation
- HTTP 503 responses when the database is unavailable
- Dedicated `/health` endpoint

### Known Limitations

- Live generative AI is currently available only in the local installation.
- Cloud semantic embeddings are disabled.
- AI-generated answers may contain inaccuracies and should be reviewed.
- Public demo availability depends on hosting resource limits and trial availability.
- Dynamic cloud outbound IP addresses may require MongoDB Atlas network access updates.
- Full production-grade scalability and regression testing remain future work.

Please use fictional or redacted candidate information when evaluating the public demonstration.

---

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [AI Intelligence Engine](#ai-intelligence-engine)
- [Hybrid RAG Architecture](#hybrid-rag-architecture)
- [Adaptive Interview Engine](#adaptive-interview-engine)
- [Recruiter Workspace](#recruiter-workspace)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Installation and Setup](#installation-and-setup)
- [Engineering Optimizations](#engineering-optimizations)
- [Security and Privacy](#security-and-privacy)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Overview

InterviewOS is a full-stack AI-powered interview preparation and recruitment
planning platform designed to bridge the gap between a candidate's existing
skills and the requirements of a target job role.

Unlike conventional interview preparation platforms that rely primarily on
static question banks, InterviewOS combines contextual AI generation,
retrieval-augmented generation, adaptive interview simulations and persistent
learning analytics.

The platform integrates two pretrained AI models:

- **Qwen2.5 3B** for contextual content generation and interview feedback.
- **Nomic Embed Text** for semantic search and technical knowledge retrieval.

Both models are served through Ollama inside a dedicated Docker container,
eliminating the current implementation's dependency on external LLM APIs.

InterviewOS also provides a dedicated recruiter workspace for generating,
customizing and managing structured interview kits.

---

## Problem Statement

Traditional interview preparation often suffers from several limitations:

- Generic interview questions that do not reflect individual candidate profiles.
- Limited personalization according to specific job requirements.
- Lack of adaptive feedback during interview practice.
- Difficulty identifying technical knowledge gaps.
- Fragmented preparation resources.
- Time-consuming interview planning for recruiters.

InterviewOS addresses these challenges by combining full-stack software
engineering with generative AI and information retrieval techniques.

The objective is to provide a contextual, interactive and structured
preparation experience while supporting human-led recruitment planning.

---

## Key Features

### 1. Personalized Interview Preparation

- Resume analysis using automated document processing.
- Job-description and candidate-profile analysis.
- Personalized technical and behavioral interview questions.
- Suggested model answers and discussion guidance.
- Keyword-based skill-gap identification.
- Structured preparation roadmaps.

### 2. Self-Hosted Generative AI

- Qwen2.5 3B language model.
- Local inference through Ollama.
- Configurable context windows and generation limits.
- Structured JSON response generation.
- Application-level output validation.
- Rule-based fallback when inference is unavailable.

### 3. Progressive AI Generation

Instead of blocking the entire interface while waiting for the LLM,
InterviewOS initially generates a rule-based preparation report.

Users can subsequently request contextual AI enrichment.

This approach provides:

- Immediate access to initial preparation content.
- Independent contextual generation.
- Saved AI-enriched reports.
- Failure recovery and retry support.
- Reduced unnecessary duplicate generation requests.

### 4. Hybrid Retrieval-Augmented Generation

InterviewOS combines semantic and lexical retrieval to identify
relevant technical knowledge before AI generation.

Features include:

- Nomic text embeddings.
- Cosine similarity.
- Keyword-based relevance scoring.
- Hybrid relevance ranking.
- In-memory document embedding caching.
- Curated technical references with documentation links.
- Lexical fallback when embeddings are unavailable.

### 5. Adaptive Interview Simulator

- Technical and behavioral interview practice.
- Context-aware follow-up questions.
- AI-generated feedback on submitted answers.
- Previous-answer context.
- Topic rotation for broader interview coverage.
- Persistent five-answer interview sessions.
- Saved progress and practice history.

### 6. Learning Intelligence Dashboard

- Interview practice activity tracking.
- Personalized revision suggestions.
- Saved roadmap task completion.
- Persistent learning progress.
- Recent interview activity summaries.

### 7. Recruiter Workspace

- Role-specific interview kit generation.
- Job requirement analysis.
- Technical and behavioral question drafting.
- Editable questions and discussion criteria.
- Manual interview kit creation.
- Saved interview kits.
- Copy and browser-based PDF printing.

### 8. Authentication and Document Processing

- JWT-based authentication.
- bcrypt password hashing.
- Protected application routes.
- Token blacklisting during logout.
- PDF and DOCX resume processing.
- Resume PDF generation using PDFKit.

---

## System Architecture

InterviewOS uses a containerized client-server architecture with
independent AI inference services.

```mermaid
flowchart TD
    U[Student / Recruiter] --> F[React Frontend]

    subgraph Application[Application Container]
        F --> API[Express REST API]
        API --> AUTH[Authentication Middleware]
        AUTH --> CTRL[Controllers]
        CTRL --> SERV[Application Services]

        SERV --> DOC[Document Processing]
        SERV --> AI[AI Intelligence Engine]
        SERV --> RAG[Hybrid Retrieval Engine]
        SERV --> ADAPT[Adaptive Interview Engine]
        SERV --> LEARN[Learning Intelligence]
        SERV --> REC[Recruiter Workspace]
    end

    SERV --> DB[(MongoDB Atlas)]

    subgraph Ollama[Private AI Container]
        Q[Qwen2.5 3B]
        N[Nomic Embed Text]
    end

    AI --> Q
    ADAPT --> Q
    REC --> Q
    RAG --> N
    RAG --> KB[Curated Technical Knowledge Base]

    VOL[(Persistent Model Volume)] --- Ollama
```

### Architectural Responsibilities

| Component | Responsibility |
|---|---|
| React Frontend | User interface and interactive dashboards |
| Express API | Request handling and application orchestration |
| Authentication Middleware | JWT verification and access control |
| Intelligence Engine | Contextual preparation generation |
| Research Engine | Semantic and lexical knowledge retrieval |
| Adaptive Engine | Interview sessions and contextual feedback |
| Learning Engine | Practice analytics and roadmap progress |
| Recruiter Engine | Interview kit generation and management |
| MongoDB | Persistent application data |
| Ollama | AI model loading and inference |
| Docker | Reproducible runtime environments |

The frontend is compiled during the Docker build and served through
Express, allowing the application and REST API to operate through
a single origin.

The application communicates with Ollama through a private Docker network.

---

## AI Intelligence Engine

The AI intelligence engine transforms candidate information into
structured interview preparation content.

### Generation Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Express Backend
    participant D as MongoDB
    participant O as Ollama

    U->>F: Upload resume and job description
    F->>B: Submit candidate information
    B->>B: Extract and process resume text
    B->>B: Generate rule-based preparation report
    B->>D: Save initial report
    B-->>F: Display initial preparation

    U->>F: Request contextual AI generation
    F->>B: Start AI enrichment
    B->>O: Retrieve relevant embeddings
    O-->>B: Return embedding vectors
    B->>B: Rank technical references
    B->>O: Send contextual prompt
    O-->>B: Return structured AI response
    B->>B: Parse and validate output
    B->>D: Save enriched report
    B-->>F: Display personalized content
```

### Model Configuration

| Parameter | Configuration |
|---|---|
| Generative Model | Qwen2.5 3B |
| Inference Runtime | Ollama |
| Embedding Model | Nomic Embed Text |
| Context Window | 4096 tokens for tuned report generation |
| Output Limit | 1200 tokens for tuned report generation |
| Response Format | Structured JSON |
| Error Handling | Validation, fallback and retry |

The models are pretrained. InterviewOS does not train or fine-tune
a language model.

Instead, application-level intelligence is implemented through prompt
engineering, contextual retrieval, structured response processing
and persistent session management.

---

## Hybrid RAG Architecture

Retrieval-Augmented Generation improves contextual generation by
retrieving relevant information from a knowledge base before
constructing the language model prompt.

InterviewOS maintains 18 curated technical reference entries
covering software engineering concepts.

### Retrieval Pipeline

```mermaid
flowchart TD
    Q[User Query] --> P[Query Processing]

    P --> S[Semantic Search]
    P --> K[Keyword Search]

    S --> E[Nomic Embeddings]
    E --> C[Cosine Similarity]

    K --> L[Lexical Relevance]

    C --> H[Hybrid Ranking]
    L --> H

    H --> T[Top Relevant References]
    T --> PROMPT[Contextual Prompt Construction]
    PROMPT --> LLM[Qwen2.5 Language Model]
    LLM --> V[Output Validation]
    V --> R[Contextual AI Response]
```

### Semantic Retrieval

The embedding model converts textual information into
high-dimensional numerical vectors.

Semantically similar documents generally have similar vector
representations, even when they do not contain exactly the same words.

### Cosine Similarity

Cosine similarity measures the similarity between the query vector
and reference document vectors.

$$
\operatorname{similarity}(A,B)
=
\frac{A \cdot B}{\|A\|\|B\|}
$$

### Hybrid Ranking

InterviewOS combines semantic similarity with normalized lexical relevance.

$$
S_{hybrid}
=
0.65S_{semantic}
+
0.35S_{lexical}
$$

| Retrieval Method | Weight |
|---|---|
| Semantic Similarity | 65% |
| Keyword Relevance | 35% |

These weights are manually configured rather than learned through training.

Relevant technical notes are selected and incorporated into contextual
generation prompts.

### Why Hybrid Retrieval?

Keyword retrieval is useful for identifying exact technical terms,
while semantic retrieval captures conceptual relationships.

Combining both approaches supports more flexible contextual retrieval.

For the current small knowledge base, similarity calculations are
performed within the application rather than using a dedicated
vector database.

Document embeddings are cached in memory to reduce repeated computation.

---

## Adaptive Interview Engine

Traditional interview simulators present predefined questions without
considering a candidate's previous responses.

InterviewOS maintains interview context and uses submitted answers
to generate feedback and subsequent questions.

```mermaid
flowchart TD
    A[Start Interview Session] --> Q[Present Interview Question]
    Q --> R[Candidate Submits Answer]
    R --> C[Retrieve Session Context]
    C --> AI[AI Feedback Generation]
    AI --> F[Return Feedback]
    F --> DB[(Save Session Progress)]
    DB --> N{Session Complete?}
    N -->|No| NEXT[Select or Generate Next Question]
    NEXT --> Q
    N -->|Yes| REPORT[Practice Summary and Learning Analytics]
```

The engine supports contextual follow-ups, topic rotation and persistent
five-answer practice sessions.

AI-generated feedback is educational guidance rather than a validated
assessment of candidate competence.

---

## Recruiter Workspace

The recruiter workspace extends InterviewOS beyond candidate preparation
by supporting structured interview planning.

### Workflow

1. Enter a role title and job requirements.
2. Select an interview round type and duration.
3. Generate a contextual interview kit.
4. Review and customize questions.
5. Edit expected discussion points.
6. Save the interview kit.
7. Copy or print the finalized interview guide.

The workspace is account-scoped and designed to assist human interviewers.

It does not implement automated candidate ranking or hiring decisions.

---

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS, Sass |
| Routing | React Router |
| API Communication | Axios, REST APIs |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Generative AI | Qwen2.5 3B |
| AI Runtime | Ollama |
| Embedding Model | Nomic Embed Text |
| Retrieval | Hybrid RAG |
| Similarity Measurement | Cosine Similarity |
| Document Upload | Multer |
| PDF Processing | pdf-parse |
| DOCX Processing | Mammoth |
| PDF Generation | PDFKit |
| Containerization | Docker |
| Version Control | Git, GitHub |

---

## Project Structure

```text
AI-Interview-Preparation-Platform/
│
├── Backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   │
│   └── src/
│       ├── app.js
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       │
│       └── services/
│           ├── intelligence.service.js
│           ├── adaptive.service.js
│           ├── progressive.service.js
│           ├── research.service.js
│           ├── learning.service.js
│           ├── recruiter.service.js
│           ├── demo.service.js
│           ├── resume-parser.service.js
│           └── resume-pdf.service.js
│
├── Frontend/
│   ├── public/
│   ├── package.json
│   │
│   └── src/
│       ├── App.jsx
│       ├── app.routes.jsx
│       └── features/
│           ├── auth/
│           └── interview/
│               ├── hooks/
│               ├── pages/
│               ├── services/
│               └── style/
│
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md
```

The backend follows a modular architecture that separates request handling,
database operations, authentication and application intelligence.

---

## API Reference

Interview-related endpoints are mounted under `/api/interview`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Generate initial preparation report |
| GET | `/` | Retrieve user reports |
| GET | `/report/:interviewId` | Retrieve individual report |
| POST | `/report/:interviewId/enrich` | Generate contextual AI content |
| GET | `/report/:interviewId/practice` | Retrieve practice session |
| POST | `/report/:interviewId/practice/start` | Start interview session |
| POST | `/report/:interviewId/practice/answer` | Submit interview answer |
| GET | `/report/:interviewId/learning` | Retrieve learning analytics |
| PATCH | `/report/:interviewId/learning/task` | Update roadmap progress |
| POST | `/report/:interviewId/research` | Retrieve technical references |
| POST | `/resume/pdf/:interviewReportId` | Generate resume PDF |
| GET | `/recruiter/kits` | Retrieve interview kits |
| POST | `/recruiter/draft` | Generate recruiter draft |
| POST | `/recruiter/kits` | Create interview kit |
| PUT | `/recruiter/kits/:kitId` | Update interview kit |
| DELETE | `/recruiter/kits/:kitId` | Delete interview kit |

Authentication endpoints are mounted under `/api/auth`.

Interview endpoints require authentication.

---

## Installation and Setup

### Prerequisites

- Git
- Docker Desktop or Docker Engine
- MongoDB instance or MongoDB Atlas
- Sufficient disk space for the AI models
- Sufficient available RAM for local inference

### 1. Clone the Repository

```bash
git clone https://github.com/aman07052005/AI-Interview-Preparation-Platform.git

cd AI-Interview-Preparation-Platform
```

### 2. Configure Environment Variables

Create a `.env` file inside the `Backend` directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_jwt_secret

AI_MODE=ollama
OLLAMA_URL=http://interview-llm:11434
OLLAMA_MODEL=qwen2.5:3b

RESEARCH_EMBEDDINGS=true
OLLAMA_EMBED_MODEL=nomic-embed-text
```

Replace placeholder values with valid credentials.

Never commit real environment variables or credentials to GitHub.

### 3. Create Docker Network and Volume

```bash
docker network create interviewos-net

docker volume create interviewos-models
```

The private network enables communication between the application
and AI containers.

The persistent volume stores downloaded AI models.

### 4. Start the Ollama Container

```bash
docker run -d --name interview-llm --network interviewos-net -v interviewos-models:/root/.ollama ollama/ollama
```

### 5. Download AI Models

```bash
docker exec interview-llm ollama pull qwen2.5:3b

docker exec interview-llm ollama pull nomic-embed-text
```

Verify installation:

```bash
docker exec interview-llm ollama list
```

### 6. Build the Application

```bash
docker build -t ai-interview-platform .
```

### 7. Start InterviewOS

```bash
docker run -d --name ai-interview-app --network interviewos-net --env-file Backend/.env -p 127.0.0.1:3000:3000 ai-interview-platform
```

### 8. Access the Application

Open the following URL:

**http://localhost:3000**

Recruiter workspace:

**http://localhost:3000/recruiter**

### Restart an Existing Installation

After starting Docker Desktop, execute:

```bash
docker start interview-llm ai-interview-app
```

### Stop the Application

```bash
docker stop ai-interview-app interview-llm
```

Stopping containers does not delete the model volume or MongoDB records.

For subsequent startups, there is no need to download the models
or rebuild the application unless the source code changes.

---

## Engineering Optimizations

### Docker Image Optimization

The application uses a multi-stage Docker build to separate frontend
compilation from the production runtime.

Optimization measures include:

- Removal of obsolete Chromium and Puppeteer dependencies.
- Replacement of browser-based PDF generation with PDFKit.
- Removal of unused external AI SDK dependencies.
- Installation of production backend dependencies only.
- Node.js slim base image.
- Non-root container execution.

### Observed Engineering Results

| Metric | Result |
|---|---|
| Final Application Docker Image | 536 MB |
| Backend Packages Removed During Final Cleanup | 124 |
| Frontend npm Audit | 0 Reported Vulnerabilities |
| Backend Production npm Audit | 0 Reported Vulnerabilities |
| Qwen Model Download Size | Approximately 1.9 GB |
| Embedding Model Download Size | Approximately 274 MB |
| Curated Technical References | 18 |
| Documented Interview API Endpoints | 16 |
| Example Local Contextual Generation | Approximately 75 Seconds |

These results were observed during local development on
December 7, 2026.

Performance depends on hardware, model loading and inference settings.

The application image size excludes the separate Ollama image
and downloaded AI models.

### AI Performance Optimization

- Bounded generation context.
- Controlled output token limits.
- Cached reference embeddings.
- Progressive preparation generation.
- Reduced unnecessary inference requests.
- Rule-based and lexical fallback mechanisms.

---

## Security and Privacy

InterviewOS incorporates several application-level security measures:

- JWT-based authentication.
- bcrypt password hashing.
- Token blacklisting during logout.
- Authenticated API endpoints.
- Account-scoped application records.
- Environment-based secret management.
- Private Docker networking.
- Non-root application container execution.
- Dependency vulnerability auditing.

Local AI inference reduces dependence on external language model APIs.
However, application data is persisted in MongoDB, so the entire system
should not be considered fully offline.

Use fictional or appropriately redacted candidate information
when demonstrating the application.

A clean dependency audit does not guarantee complete application security.
Comprehensive authorization, upload safety, rate-limiting and
production security testing remain necessary before public deployment.

---

## Limitations

- Local CPU inference can introduce generation latency.
- Concurrent AI requests depend on available hardware.
- The curated knowledge base is limited in size.
- Hybrid retrieval weights have not been formally optimized.
- AI-generated content may contain inaccurate information.
- Skill coverage is not a validated hiring suitability score.
- The platform does not provide automated hiring decisions.
- Public cloud demo operates in rule-based mode; hosted LLM inference is pending.

---

## Future Improvements

Potential future engineering improvements include:

- Cost-effective cloud AI infrastructure.
- Dedicated vector search infrastructure for larger knowledge bases.
- Automated integration testing and CI/CD.
- Inference request queuing and concurrency management.
- Retrieval quality evaluation.
- Comprehensive production security verification.
- Improved monitoring and observability.

---

## Project Status

| Component | Status |
|---|---|
| Core Full-Stack Application | Implemented |
| Self-Hosted AI Inference | Locally Verified |
| Progressive AI Generation | Implemented |
| Adaptive Interview Simulator | Locally Demonstrated |
| Learning Intelligence | Implemented |
| Hybrid RAG Engine | Implemented |
| Recruiter Workspace | Locally Demonstrated |
| Docker Containerization | Verified |
| MongoDB Connectivity | Verified |
| Dependency Security Audit | Completed |
| Full Regression and Security Testing | Pending |
| Public Cloud Deployment | Planned |

---

## Technical References

- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Ollama Documentation](https://docs.ollama.com/)
- [Qwen2.5 Model](https://ollama.com/library/qwen2.5)
- [Nomic Embed Text](https://ollama.com/library/nomic-embed-text)
- [Docker Documentation](https://docs.docker.com/)
- [PDFKit Documentation](https://pdfkit.org/)

---

## Author

### Aman Yadav

B.Tech — Artificial Intelligence and Machine Learning

GitHub: [@aman07052005](https://github.com/aman07052005)

InterviewOS extends an earlier AI Interview Preparation Platform
with self-hosted AI inference, hybrid retrieval, progressive generation,
adaptive interviews, learning analytics and recruiter tools.

The original project history is preserved in the repository.

---

<div align="center">

### InterviewOS

**Intelligent Preparation. Adaptive Learning. Contextual AI.**

Built with React, Node.js, MongoDB, Ollama and Docker.

</div>
