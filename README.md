# MARE: Mentorium Adaptive Reasoning Engine

**A small, stateless engine that turns a student's answers into a diagnosis: what they know, how sure we are, what they misunderstand, and what to do next.**

MARE is the learning-science core of Mentorium, an Arabic-first adaptive learning platform for Syrian Baccalaureate students. It has no database and no sessions. Your app sends in an answer; MARE sends back a diagnosis.

## What it computes

For every answer event, MARE returns:

- **Mastery probability** per skill, updated with Bayesian Knowledge Tracing (BKT).
- **Uncertainty:** highest when mastery is near 50%, lowest when the engine is confident either way.
- **Confidence gap:** the distance between how confident the student said they were and what the evidence shows.
- **Misconception tags:** `superficial_correctness`, `persistent_misconception`, `guessing_pattern`.
- **A recommended action:** `probe`, `targeted_practice`, `scaffold_light`, `scaffold_heavy`, `challenge_extension`, `mixed_review`, `diagnose_and_fix` or `ground_confidence`, with reason codes. Weak mastery in a prerequisite skill changes the recommendation.

A separate queue endpoint orders lessons for a student: weak spots first, then new lessons in curriculum order, then spaced repeats, with priority boosted as the exam date approaches.

## Design principles

- **Stateless.** The caller owns the data. MARE only does maths on what it is given.
- **Pure functions.** The `/update` calculation depends only on its input, so results are reproducible and easy to test.
- **Typed contracts.** Request and response models are validated with Pydantic.
- **Validated parameters.** BKT parameters are range-checked, including the rule that slip plus guess cannot exceed 1.

## API

| Endpoint | Purpose |
| --- | --- |
| `POST /update` | One answer in, new skill state and diagnosis out |
| `POST /queue` | Skill states, lesson locks, lessons and exam date in, ordered lesson queue out |
| `GET /health` | Liveness check |

Example request:

```json
{
  "event": {
    "studentId": "s1",
    "skillId": "derivatives.chain-rule",
    "timestamp": 1760000000000,
    "correct": 1,
    "confidence": 0.9,
    "timeToAnswerMs": 42000
  }
}
```

Response from a first correct answer, using the default parameters:

```json
{
  "newState": {
    "studentId": "s1",
    "skillId": "derivatives.chain-rule",
    "masteryProbability": 0.836,
    "evidenceCount": 1,
    "paramsVersion": "v1-fixed"
  },
  "diagnostic": {
    "uncertainty": 0.327,
    "misconceptionTags": [],
    "confidenceGap": 0.064
  }
}
```

To update a student over time, send the previous `newState` back as `previousState` with the next event.

Default BKT parameters: starting knowledge 0.5, learning rate 0.1, slip 0.1, guess 0.2.

## Run it

```bash
pip install -r requirements.txt
uvicorn main:app --reload
# interactive docs at http://localhost:8000/docs
```

Or with Docker:

```bash
docker build -t mare .
docker run -p 8000:8000 mare
```

## Layout

| File | Role |
| --- | --- |
| `mare/bkt.py` | Bayesian Knowledge Tracing and parameter validation |
| `mare/rules.py` | Uncertainty, confidence gap, misconception detection |
| `mare/policy.py` | Chooses the recommended action, including prerequisite checks |
| `mare/queue_engine.py` | Orders lessons by weak spots, new material and spaced repeats |
| `mare/mare_update.py` | Ties the steps together |
| `main.py` | FastAPI app |

## Author

Built by Muafaq Belaly in Damascus.
