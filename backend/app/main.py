from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.ml.model import predict as ml_predict
from app.schemas import PredictRequest, PredictResponse

app = FastAPI(title="ML API Starter", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

IRIS_CLASSES = {0: "setosa", 1: "versicolor", 2: "virginica"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/predict", response_model=PredictResponse)
def predict(req: PredictRequest):
    result = ml_predict(req.features)
    return PredictResponse(
        prediction=result["prediction"],
        probabilities=result["probabilities"],
        class_name=IRIS_CLASSES.get(result["prediction"], "unknown"),
    )
