# REST API Project

This project implements two RESTful APIs (`GET /health` and `POST /bfhl`) using Node.js and Express. It handles mathematical operations (Fibonacci, Prime, LCM, HCF) and AI-based queries using Google Gemini.

## Features
- **Health Check**: verifies server status.
- **Mathematical Operations**:
    - Fibonacci sequence generation.
    - Prime number filtering.
    - LCM and HCF calculation.
- **AI Integration**: Answers questions using Google Gemini.
- **Robust Validation**: Ensures strict input formats and error handling.
- **Security**: Uses `helmet` and `cors`.

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add the following:
    ```env
    PORT=3000
    OFFICIAL_EMAIL=your_email@chitkara.edu.in
    AI_API_KEY=your_google_gemini_api_key
    ```
    *Note: You must provide a valid `AI_API_KEY` for the AI feature to work.*

4.  **Start the server:**
    ```bash
    npm start
    ```
    The server will run on `http://localhost:3000`.

## API Endpoints

### 1. GET /health
Returns the API status.

**Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@chitkara.edu.in",
  "data": "Server is running"
}
```

### 2. POST /bfhl
Performs operations based on the input key.

**Request Format:**
The request body must contain **exactly one key**.

| Key | Value Type | Description |
| :--- | :--- | :--- |
| `fibonacci` | Integer | Returns Fibonacci sequence up to `n` terms. |
| `prime` | Integer Array | Returns an array of prime numbers from the input. |
| `lcm` | Integer Array | Returns the LCM of the numbers. |
| `hcf` | Integer Array | Returns the HCF of the numbers. |
| `AI` | String | Returns an AI-generated answer. |

**Example Requests:**

*   **Fibonacci:**
    ```json
    { "fibonacci": 10 }
    ```
*   **Prime:**
    ```json
    { "prime": [10, 2, 3, 5, 7, 11, 13, 4] }
    ```
*   **AI:**
    ```json
    { "AI": "What is the capital of India?" }
    ```

**Response Format:**
```json
{
  "is_success": true,
  "official_email": "your_email@chitkara.edu.in",
  "data": <computed_result>
}
```

## Deployment

### Render / Railway / Vercel
1.  Push the code to a GitHub repository.
2.  Connect the repository to your deployment platform.
3.  Add the environment variables (`OFFICIAL_EMAIL`, `AI_API_KEY`) in the platform's settings.
4.  Deploy!

## Project Structure
```
src/
├── controllers/    # Request handlers
├── routes/         # API route definitions
├── services/       # External services (AI)
├── utils/          # Math utility functions
└── app.js          # Main application file
```
