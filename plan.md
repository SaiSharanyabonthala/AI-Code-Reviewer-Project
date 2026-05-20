# GitOps-Driven Automated Code Reviewer - Development Plan

## Phase 1: Backend Development (Java Spring Boot)
1. **Initialize Spring Boot Application:**
   - Base: Maven, Java 17
   - Dependencies: Spring Web, Spring Data JPA, PostgreSQL Driver, Lombok.
2. **Domain Model & Persistence:**
   - Create `ScanHistory` entity to log code reviews (id, repositoryUrl, executionTimestamp, rawJsonReport).
   - Configure application properties for PostgreSQL database connection.
3. **Core API Endpoints:**
   - Implement `ScanController` with a `POST /api/scan/snippet` endpoint to receive incoming webhook payloads or plain text code for analysis.
4. **Git Webhook Integration (Optional but recommended):**
   - Expose endpoints to capture GitHub/GitLab webhook events on pull requests.

## Phase 2: Frontend Development (React + Tailwind CSS)
1. **Initialize React App:**
   - Set up using Vite (`npm create vite@latest frontend -- --template react`).
2. **Tailwind CSS Configuration:**
   - Install Tailwind CSS and initialize `tailwind.config.js`.
3. **Dashboard UI:**
   - Build a modern dashboard to display the latest `ScanHistory` entries.
   - Component to view the diff snippet and the resulting AI review side-by-side.
4. **API Integration:**
   - Fetch data from the Spring Boot backend REST APIs and update the UI in real-time.

## Phase 3: Local Ollama Integration
1. **Ollama Setup:**
   - Run a local instance of Ollama with a suitable coding model (e.g., `llama3` or `codellama`).
2. **Backend AI Integration:**
   - Within the backend service, construct a prompt containing the code diff.
   - Make an HTTP call to the local Ollama API endpoint (`http://localhost:11434/api/generate`).
3. **Feedback Processing:**
   - Parse the JSON response from Ollama.
   - Save the AI-generated review into the `rawJsonReport` field of the `ScanHistory` entity.
   - Provide the parsed feedback back to the caller/frontend.
