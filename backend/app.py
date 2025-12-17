from fastapi import FastAPI
from pydantic import BaseModel
from traffic_ai import fuzzy_logic, genetic_algorithm, q_learning
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TrafficRequest(BaseModel):
    algorithm: str
    traffic: int

@app.post("/predict")
def predict(req: TrafficRequest):
    if req.algorithm == "fuzzy":
        factor = fuzzy_logic(req.traffic)
    elif req.algorithm == "genetic":
        factor = genetic_algorithm(req.traffic)
    elif req.algorithm == "qlearning":
        factor = q_learning(req.traffic)
    else:
        # Default factor if algorithm is not recognized (though not possible with your selector)
        factor = 1.0

    return {
        "algorithm": req.algorithm,
        "traffic": req.traffic,
        "factor": factor
    }

@app.get("/")
def root():
    return {"message": "Smart City Traffic AI Backend"}