# Cashew Disease Detection

AI-based cashew leaf disease detection web application powered by the pretrained `convnext_small` model (`backend/models/model.safetensors` and `backend/models/config.json`).

## Supported Classes (5)

1. `Anthracnose`
2. `Gummosis`
3. `Healthy`
4. `Leaf Miner`
5. `Red Rust`

## Project Structure

```text
CashewDiseaseDetection/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── model_service.py
│   │   └── schemas.py
│   ├── models/
│   │   ├── model.safetensors
│   │   └── config.json
│   ├── test_images/
│   ├── .env.example
│   ├── Dockerfile
│   ├── requirements.txt
│   └── test_model.py
├── frontend/
│   ├── src/
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
└── README.md
```

## Local Development

### 1. Start the FastAPI Backend

```powershell
cd CashewDiseaseDetection\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

### 2. Start the React Dev Server (with `/api` proxy)

```powershell
cd CashewDiseaseDetection\frontend
npm run dev
```

Open `http://localhost:5173`.

## Single-Server Production Mode (FastAPI + Built React)

```powershell
cd CashewDiseaseDetection\frontend
npm run build

cd ..\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

When `frontend/dist` exists, FastAPI serves both `/api/*` and the React app at `http://127.0.0.1:8000`.

## Docker Deployment

```bash
docker compose up --build -d
```

- Frontend (Nginx): `http://localhost`
- Backend API: `http://localhost:8000/api/health`
