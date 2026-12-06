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

## Cloud Deployment (Render + Vercel)

### 1. Deploy Backend on Render (CPU-Only)

- **Root Directory**: `backend`
- **Build Command**: `pip install -r requirements-render.txt`
- **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Health Check Path**: `/api/health`
- **Recommended Instance**: Standard (`2 GB` RAM) for reliable PyTorch + ConvNeXt-Small CPU inference.
- **Environment Variables**:
  - `ALLOWED_ORIGINS`: Set to your deployed Vercel URL (no trailing slash) once Vercel is deployed.
- You can also deploy using the included `render.yaml` Blueprint at the repository root.

### 2. Deploy Frontend on Vercel

- **Root Directory**: `frontend`
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Routing**: Configured via `frontend/vercel.json`
- **Environment Variables**:
  - `VITE_API_BASE_URL`: Set to your live Render backend URL (no trailing slash).

### 3. Finalize CORS

After Vercel gives you your live frontend URL, update `ALLOWED_ORIGINS` in the Render dashboard with that exact URL and redeploy/restart the Render service.

