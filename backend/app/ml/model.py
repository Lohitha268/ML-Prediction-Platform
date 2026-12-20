import joblib
import os
import numpy as np

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")

_model = None


def load_model():
    global _model
    if _model is None:
        _model = joblib.load(MODEL_PATH)
    return _model


def predict(features: list) -> dict:
    model = load_model()
    arr = np.array(features).reshape(1, -1)
    pred = int(model.predict(arr)[0])
    probs = model.predict_proba(arr)[0].tolist()
    return {"prediction": pred, "probabilities": probs}
