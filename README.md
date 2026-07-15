# MARE: Mentorium Adaptive Reasoning Engine

MARE is a deterministic, stateless, and passive diagnostic engine for adaptive education platforms. It is designed to consume raw interaction data and return structured pedagogical diagnostics.

## Features
- **Deterministic**: Same input always produces the same output.
- **Stateless**: Holds no database, session state, or history.
- **Psychometric-based**: Utilizes Bayesian Knowledge Tracing (BKT) and item response theory.

## Deployment Instructions

### 1. Requirements
Ensure you have a `requirements.txt` file in the root.

### 2. Deploy to Fly.io (Free)
1. Install [flyctl](https://fly.io/docs/hands-on/installing/).
2. Run `fly launch` in this directory.
3. Set your Gemini API key:
   ```bash
   fly secrets set GEMINI_API_KEY=your_key_here
   ```
4. Deploy:
   ```bash
   fly deploy
   ```

### 3. Deploy to Render (Free)
1. Connect your GitHub repository to [Render.com](https://render.com).
2. Create a new "Web Service".
3. Use the `Dockerfile` in this repo.
4. Set the `GEMINI_API_KEY` in environment settings.
