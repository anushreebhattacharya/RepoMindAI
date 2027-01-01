
# 🧠 RepoMindAI – AI-Powered Codebase Assistant

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![RAG](https://img.shields.io/badge/Generative_AI-RAG-purple?style=for-the-badge)
![ChromaDB](https://img.shields.io/badge/Vector_DB-ChromaDB-orange?style=for-the-badge)
![Groq](https://img.shields.io/badge/LLM-Groq-red?style=for-the-badge)

## 📌 Overview

RepoMindAI is an AI-powered codebase assistant that enables developers to interact with software repositories using natural language.

Instead of manually navigating hundreds of source files, developers can upload a repository, ask questions about its implementation, and receive context-aware answers grounded in the actual source code.

The application combines the MERN stack with Retrieval-Augmented Generation (RAG), semantic search, vector embeddings, ChromaDB, and Groq-powered large language models.

## 🎯 Problem Statement

Understanding an unfamiliar or large codebase can be time-consuming, especially when:

- Onboarding into an existing software project.
- Exploring unfamiliar repositories.
- Understanding complex application architecture.
- Locating specific functionality across multiple files.
- Investigating dependencies and implementation details.
- Working with insufficient documentation.

RepoMindAI addresses these challenges by transforming source code into a searchable knowledge base and providing an intelligent conversational interface.

## ✨ Key Features

- **Repository Upload:** Upload source code repositories in ZIP format.
- **Automated Repository Indexing:** Extract and process source code files.
- **Code Chunking:** Divide source code into smaller, overlapping chunks while preserving context.
- **Semantic Search:** Retrieve relevant code using vector similarity rather than traditional keyword matching.
- **AI-Powered Code Assistant:** Ask natural language questions about repository implementation.
- **Retrieval-Augmented Generation:** Generate answers using relevant repository context.
- **Source References:** Identify relevant source files and line numbers.
- **Local Embedding Generation:** Generate embeddings using Hugging Face transformer models.
- **Vector Storage:** Store and retrieve code embeddings using ChromaDB.
- **Docker Integration:** Run ChromaDB in a containerized environment with persistent storage.
- **Responsive Interface:** Modern frontend built using React and Tailwind CSS.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Vector Database | ChromaDB |
| Generative AI | Groq API, LLM |
| Embedding Model | all-MiniLM-L6-v2 |
| AI Architecture | Retrieval-Augmented Generation |
| File Handling | Multer, AdmZip |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Node.js and Express Backend]

    C --> D[Repository Upload]
    D --> E[ZIP Extraction]
    E --> F[Source Code Processing]
    F --> G[Code Chunking]
    G --> H[Embedding Generation]
    H --> I[(ChromaDB)]

    C --> J[(MongoDB)]

    C --> K[User Query]
    K --> L[Query Embedding]
    L --> M[Semantic Similarity Search]
    I --> M
    M --> N[Relevant Code Context]
    N --> O[Prompt Construction]
    K --> O
    O --> P[Groq LLM]
    P --> Q[Context-Aware Response]
    Q --> B
```

## ⚙️ How It Works

### Phase 1: Repository Indexing

1. The user uploads a ZIP file containing a source code repository.
2. The backend extracts the repository contents.
3. Relevant source code files are identified.
4. Source code is divided into overlapping chunks.
5. Each chunk is converted into a numerical vector embedding.
6. Embeddings and associated source metadata are stored in ChromaDB.
7. Repository metadata is maintained in MongoDB.

### Phase 2: Query Processing

1. The user submits a natural language question.
2. The question is converted into a vector embedding.
3. ChromaDB performs a semantic similarity search.
4. Relevant source code chunks are retrieved.
5. Retrieved context and the user question are combined into a prompt.
6. The prompt is sent to the Groq LLM.
7. A context-aware response is generated.
8. The response is displayed alongside relevant source references.

## 🤖 Retrieval-Augmented Generation Pipeline

```mermaid
flowchart LR
    A[User Question] --> B[Embedding Model]
    B --> C[Vector Search]
    D[(ChromaDB)] --> C
    C --> E[Retrieved Code]
    E --> F[Augmented Prompt]
    F --> G[Groq LLM]
    G --> H[AI Response]
```

Unlike a standalone LLM, RepoMindAI retrieves relevant information from the uploaded repository before generating a response.

This approach helps:

- Reduce hallucinations.
- Improve repository-specific responses.
- Provide relevant source references.
- Avoid sending the entire codebase to the LLM.
- Improve developer productivity.

## 🧩 Embedding and Chunking Strategy

RepoMindAI uses the `all-MiniLM-L6-v2` sentence transformer model to generate vector representations of source code.

| Parameter | Configuration |
|---|---|
| Embedding Model | all-MiniLM-L6-v2 |
| Embedding Dimensions | 384 |
| Chunk Size | 80 lines |
| Chunk Overlap | 15 lines |
| Maximum Chunks | 500 |
| Maximum Upload Size | 10 MB |

Overlapping chunks help preserve contextual relationships between consecutive sections of source code.

## 📂 Project Structure

```text
RepoMindAI/
│
├── Backend/
│   └── Backend application and RAG pipeline
│
├── Frontend/
│   └── React application and user interface
│
├── docker-compose.yml
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Ensure the following are installed:

- Node.js
- npm
- Git
- Docker Desktop
- MongoDB or a MongoDB Atlas account
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/anushreebhattacharya/RepoMindAI.git

cd RepoMindAI
```

### 2. Start ChromaDB

Make sure Docker Desktop is running.

```bash
docker compose up -d
```

Verify that the container is running:

```bash
docker ps
```

ChromaDB runs on:

```text
http://localhost:8000
```

### 3. Configure the Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend directory.

Configure the environment variables required by the backend, including:

- MongoDB connection URI
- Groq API key
- ChromaDB connection URL
- Backend port
- Authentication secret, if required

Use the environment variable names defined in the backend source code.

Never commit the `.env` file or API keys to GitHub.

### 4. Start the Backend

```bash
npm run dev
```

If the development script is unavailable, check the scripts defined in `Backend/package.json`.

### 5. Configure the Frontend

Open another terminal from the project root.

```bash
cd Frontend
npm install
npm run dev
```

Open the application at the local URL displayed in the terminal, typically:

```text
http://localhost:5173
```

## 🐳 Docker Integration

RepoMindAI uses Docker Compose to manage the ChromaDB vector database.

Docker provides:

- Consistent development environments.
- Simplified database configuration.
- Persistent vector storage.
- Service isolation.
- Automatic container restart.

Start the service:

```bash
docker compose up -d
```

View container logs:

```bash
docker compose logs -f
```

Stop the service:

```bash
docker compose down
```

## 💬 Example Queries

After uploading and indexing a repository, users can ask questions such as:

- Explain the architecture of this project.
- How does authentication work?
- Where are the API endpoints defined?
- Explain the database schema.
- How does the frontend communicate with the backend?
- What is the purpose of this function?
- Explain the error-handling mechanism.
- How is data processed and stored?
- Which files implement the core business logic?

## 🌍 Real-World Use Cases

- Developer onboarding
- Codebase exploration
- Software maintenance
- Technical documentation assistance
- Open-source repository understanding
- Legacy code comprehension
- Software architecture analysis
- Developer knowledge management

## 📈 Engineering Concepts Implemented

- Full-stack application development
- RESTful API architecture
- Retrieval-Augmented Generation
- Natural language processing
- Transformer-based embeddings
- Vector similarity search
- Source code processing
- File upload and extraction
- Database integration
- Containerization
- Separation of concerns

## 🔮 Future Enhancements

- Direct GitHub repository integration
- GitHub OAuth authentication
- Hybrid search using semantic and keyword retrieval
- Cross-encoder reranking
- Incremental repository indexing
- AST-based intelligent code chunking
- Multi-repository search
- Code dependency visualization
- AI-powered documentation generation
- Agentic codebase exploration
- Automated test generation
- Redis caching
- Background job processing
- CI/CD using GitHub Actions
- Cloud deployment using AWS

## ⚠️ Limitations

- AI-generated responses may contain inaccuracies.
- Retrieval quality depends on the embedding and chunking strategies.
- Large repositories may require additional processing time.
- Retrieved source code context is sent to the configured LLM provider.
- Users should avoid uploading repositories containing credentials, secrets, or confidential code without authorization.

## 📚 Learning Outcomes

Through the development of RepoMindAI, I gained practical experience in:

- Building full-stack AI-powered applications.
- Integrating large language models into web applications.
- Designing end-to-end RAG pipelines.
- Generating and storing vector embeddings.
- Implementing semantic retrieval.
- Working with vector databases.
- Processing and indexing software repositories.
- Managing containerized services using Docker.

## 👩‍💻 Author

**Anushree Bhattacharya**

B.Tech – Information Technology  
Guru Ghasidas Vishwavidyalaya

[GitHub](https://github.com/anushreebhattacharya)
Live Link - https://repo-mind-ai-pearl.vercel.app

## ⭐ Support

If you find this project useful, consider giving the repository a star.

---

**RepoMindAI — Understand codebases through intelligent conversations.**
