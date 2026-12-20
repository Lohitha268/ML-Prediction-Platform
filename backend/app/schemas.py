from pydantic import BaseModel, Field


class PredictRequest(BaseModel):
    features: list[float] = Field(
        ..., example=[5.1, 3.5, 1.4, 0.2],
        description="Iris flower features: sepal length, sepal width, petal length, petal width"
    )


class PredictResponse(BaseModel):
    prediction: int
    probabilities: list[float]
    class_name: str
