# AI Customer Support Bot

## Project Objective
To build an AI-powered customer support bot capable of handling frequently asked questions, managing conversation context, and simulating escalation scenarios for unresolved queries.

## Scope of Work
*   **Input:** FAQs dataset & customer queries
*   **Contextual Memory:** Retain previous conversation turns using a PostgreSQL database.
*   **Escalation Simulation:** Trigger escalation when the AI cannot answer a query or specific keywords are detected.
*   **Backend API:** REST endpoints for chat interaction and conversation management.
*   **LLM Integration:** Utilizes Google Gemini (`gemini-2.5-flash`) for natural language understanding and generation.

## Technical Expectations Met
*   **Backend API:** Built with FastAPI.
*   **LLM Integration:** Google Gemini `gemini-2.5-flash` for response generation and summarization.
*   **Database:** PostgreSQL for session tracking, conversation history, and messages.
*   **Session Management:** Implemented through `ConversationManager` and database models.

## Getting Started

### Prerequisites
*   Python 3.10+
*   `pip` (Python package installer)
*   An online PostgreSQL database (e.g., Aiven, Render, ElephantSQL, etc.)
*   A Google Gemini API Key

### Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-customer-support-bot.git
    cd ai-customer-support-bot/backend
    ```

2.  **Create and activate a Python virtual environment:**
    ```bash
    python3 -m venv .venv
    source .venv/bin/activate # On macOS/Linux
    # .venv\Scripts\activate.bat # On Windows (Command Prompt)
    # .venv\Scripts\Activate.ps1 # On Windows (PowerShell)
    ```

3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Configure Environment Variables:**
    Create a `.env` file in the `backend/` directory based on `backend/.env.example`.
    ```
    # backend/.env
    APP_NAME="AI Customer Support Bot"
    DEBUG=True
    ENVIRONMENT="development"
    DATABASE_URL="postgresql+psycopg2://[your_user]:[your_password]@[your_host]:[your_port]/[your_db_name]?sslmode=require"
    GOOGLE_API_KEY="YOUR_ACTUAL_GEMINI_API_KEY"
    ```
    **Remember to replace `[your_user]`, `[your_password]`, `[your_host]`, `[your_port]`, `[your_db_name]`, and `YOUR_ACTUAL_GEMINI_API_KEY` with your actual credentials.** The `sslmode=require` might be necessary for some cloud PostgreSQL providers.

5.  **Run the Backend API:**
    ```bash
    uvicorn app.main:app --reload
    ```
    The API will be accessible at `http://127.0.0.1:8000`.

6.  **Access API Documentation:**
    Open your browser and navigate to `http://127.0.0.1:8000/docs` to interact with the API endpoints using Swagger UI.

## API Endpoints

*   `POST /api/chat`: Send a user message, receive a bot response, and manage conversation context.
*   `GET /api/chat/{session_id}`: Retrieve the full message history for a given conversation.
*   `POST /api/summarize/{session_id}`: Get a summary of a specific conversation.
*   `GET /`: Welcome message.
*   `GET /health`: Health check endpoint.

## Further Development
*   Frontend chat interface (e.g., React, Vue, Svelte)
*   Advanced FAQ retrieval (RAG)
*   Improved escalation logic (sentiment analysis, multiple rounds of unanswered questions)
*   User authentication
*   Deployment to a cloud platform
*   More sophisticated prompt engineering for specific bot behaviors.