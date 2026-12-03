# TubeMind AI – YouTube RAG Assistant

Framewise is an AI-powered YouTube assistant that allows users to ask questions about YouTube videos and receive context-aware answers using Retrieval-Augmented Generation (RAG).

## Features

- User registration and login.
- Google authentication.
- Add YouTube videos using URLs.
- Automatic transcript extraction.
- AI-powered question answering.
- Semantic search using vector embeddings.
- Chat history management.
- User dashboard and profile.
- Admin dashboard and user management.
- Forgot password and reset password functionality.

## Tech Stack

**Frontend:** React.js, Vite, Tailwind CSS

**Backend:** Node.js, Express.js

**Database:** Neon PostgreSQL

**AI & RAG:** Groq API, Gemini Embeddings, Qdrant

**Authentication:** JWT, Google OAuth, bcryptjs

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL

```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and configure your required environment variables:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL_POOLED=your_database_url
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_groq_model
GOOGLE_API_KEY=your_gemini_api_key
QDRANT_URL=your_qdrant_url
QDRANT_API_KEY=your_qdrant_api_key
```

Start the backend:

```bash
npm run backend
```

Start the frontend:

```bash
cd frontend
npm run dev
```

## Project Goal

To make YouTube video content easier to understand through AI-powered conversations and intelligent information retrieval.

## Author

Developed as an AI-powered YouTube RAG Assistant project.

**TubeMind AI – Understand YouTube Videos Through AI.**