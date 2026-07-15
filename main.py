from datetime import datetime
from typing import List, Any
from fastapi import FastAPI
from mare.mare_update import mare_update
from mare.queue_engine import build_queue, LessonLock, QueueItem
from mare.types_models import MareUpdateInput, MareUpdateOutput, SkillState
from pydantic import BaseModel

app = FastAPI(title="MARE Engine")

class QueueCalculationInput(BaseModel):
    states: List[SkillState]
    locks: List[LessonLock]
    lessons: List[dict[str, Any]]
    exam_date: datetime

@app.post("/update", response_model=MareUpdateOutput)
def update(inp: MareUpdateInput):
    return mare_update(inp)

@app.post("/queue", response_model=List[QueueItem])
def calculate_queue(inp: QueueCalculationInput):
    return build_queue(inp.states, inp.locks, inp.lessons, inp.exam_date)

@app.get("/health")
def health():
    return {"status": "ok"}
