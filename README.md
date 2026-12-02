# CV page with chatbot (MIS251)

Flask app: an English CV page plus a chatbot that answers questions about the CV using Gemma 4 through the Google AI Studio (Gemini) API.

## Run locally
    pip install -r requirements.txt
    export GEMINI_API_KEY="your key from Google AI Studio"
    python app.py

## Deploy on Render
1. Push this folder to a GitHub repo.
2. Render: New > Web Service > connect the repo.
3. Build command: `pip install -r requirements.txt`; start command: `gunicorn app:app`.
4. Add the environment variable `GEMINI_API_KEY` (never commit it).
5. Deploy. `/health` should return `{"status":"ok"}`.
