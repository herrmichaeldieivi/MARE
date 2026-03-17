# MARE API

**Mentorium Adaptive Reasoning Engine** — deployed as a black-box REST API.

Clients send evidence events. MARE returns mastery scores, misconception tags, and teaching mode recommendations. The implementation never leaves the server.

---

## Endpoints

### `POST /api/update`
Run BKT update + get diagnostic + action recommendations.

**Headers:** `x-api-key: your_key`

**Body:**
```json
{
  "event": {
    "studentId": "student_123",
    "skillId": "kin_pendulum",
    "timestamp": 1699999999000,
    "correct": 1,
    "confidence": 0.8,
    "timeToAnswerMs": 4200
  },
  "previousState": null,
  "recentEvents": []
}
```

**Response:**
```json
{
  "newState": {
    "studentId": "student_123",
    "skillId": "kin_pendulum",
    "masteryProbability": 0.556,
    "evidenceCount": 1,
    "lastUpdatedAt": 1699999999000,
    "paramsVersion": "v1-fixed"
  },
  "diagnostic": {
    "studentId": "student_123",
    "skillId": "kin_pendulum",
    "masteryProbability": 0.556,
    "uncertainty": 0.888,
    "misconceptionTags": [],
    "confidenceGap": 0.244
  },
  "actions": [
    {
      "actionType": "probe",
      "targetSkill": "kin_pendulum",
      "priority": 4,
      "reasonCodes": ["high_uncertainty"]
    }
  ]
}
```

---

### `POST /api/diagnose`
Get diagnostic + actions for an existing state without recording a new event.

**Body:**
```json
{
  "skillState": { ... },
  "recentEvents": [ ... ]
}
```

---

### `GET /api/health`
Returns engine status and version.

---

## Action Types

| Action | When |
|--------|------|
| `scaffold_heavy` | Mastery ≤ 0.2 |
| `scaffold_light` | Mastery ≤ 0.4 |
| `probe` | High uncertainty |
| `targeted_practice` | Mid mastery, low uncertainty |
| `challenge_extension` | Mastery ≥ 0.8 |
| `diagnose_and_fix` | Misconception detected |
| `ground_confidence` | Confidence gap ≥ 0.3 |
| `mixed_review` | Weak prerequisites |

## Misconception Tags

| Tag | Meaning |
|-----|---------|
| `superficial_correctness` | Fast/confident correct answers but mastery still low |
| `persistent_misconception` | Same error code repeated 3+ times |
| `guessing_pattern` | Fast correct streak with low mastery |

---

## Deploy to Vercel

```bash
# 1. Clone / create project
npm install

# 2. Set environment variable in Vercel dashboard:
#    MARE_API_KEY = your_secret_key

# 3. Deploy
vercel --prod
```

Or connect your GitHub repo to Vercel and it deploys automatically on push.

---

## Licensing

Contact michael@mentorium.app to obtain an API key.
