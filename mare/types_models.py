"""Pydantic models aligned with shared TypeScript types (types.ts)."""
from __future__ import annotations

from typing import Any, Literal, Optional

from pydantic import BaseModel, Field

SkillId = str
StudentId = str


class EvidenceEvent(BaseModel):
    student_id: str = Field(alias="studentId")
    skill_id: str = Field(alias="skillId")
    timestamp: float  # ms epoch
    correct: Literal[0, 1]
    confidence: Optional[float] = None
    time_to_answer_ms: Optional[int] = Field(None, alias="timeToAnswerMs")
    metadata: Optional[dict[str, Any]] = None

    model_config = {"populate_by_name": True}


class SkillState(BaseModel):
    student_id: str = Field(alias="studentId")
    skill_id: str = Field(alias="skillId")
    mastery_probability: float = Field(alias="masteryProbability")
    evidence_count: int = Field(alias="evidenceCount")
    last_updated_at: Optional[float] = Field(None, alias="lastUpdatedAt")
    params_version: str = Field(alias="paramsVersion")

    model_config = {"populate_by_name": True}


class BktParameters(BaseModel):
    p_l0: float = Field(alias="pL0")
    p_t: float = Field(alias="pT")
    p_s: float = Field(alias="pS")
    p_g: float = Field(alias="pG")
    version: str

    model_config = {"populate_by_name": True}


MisconceptionTag = Literal[
    "superficial_correctness",
    "persistent_misconception",
    "guessing_pattern",
]


class DiagnosticState(BaseModel):
    student_id: str = Field(alias="studentId")
    skill_id: str = Field(alias="skillId")
    mastery_probability: float = Field(alias="masteryProbability")
    uncertainty: float
    misconception_tags: list[str] = Field(alias="misconceptionTags")
    confidence_gap: float = Field(alias="confidenceGap")

    model_config = {"populate_by_name": True}


ActionType = Literal[
    "probe",
    "targeted_practice",
    "scaffold_light",
    "scaffold_heavy",
    "challenge_extension",
    "mixed_review",
    "diagnose_and_fix",
    "ground_confidence",
]


class ActionRecommendation(BaseModel):
    action_type: ActionType = Field(alias="actionType")
    target_skill: str = Field(alias="targetSkill")
    priority: int
    reason_codes: list[str] = Field(alias="reasonCodes")

    model_config = {"populate_by_name": True}


class StudentProfile(BaseModel):
    name: Optional[str] = None
    preferred_language: Literal["arabic", "english", "bilingual"] = Field(
        alias="preferredLanguage"
    )
    grade_level: Optional[str] = Field(None, alias="gradeLevel")
    subject_context: Optional[str] = Field(None, alias="subjectContext")

    model_config = {"populate_by_name": True}


class SkillSummary(BaseModel):
    skill_id: str = Field(alias="skillId")
    label: str
    diagnostic: DiagnosticState
    action: ActionRecommendation

    model_config = {"populate_by_name": True}


class MareBriefing(BaseModel):
    student: StudentProfile
    skills: list[SkillSummary]
    focus_skill: Optional[SkillSummary] = Field(None, alias="focusSkill")

    model_config = {"populate_by_name": True}


class GroqMessage(BaseModel):
    role: Literal["system", "user", "assistant"]
    content: str


class GroqCallOptions(BaseModel):
    model: Optional[str] = None
    max_tokens: Optional[int] = Field(None, alias="maxTokens")
    temperature: Optional[float] = None

    model_config = {"populate_by_name": True}


class MareSession(BaseModel):
    system_prompt: str = Field(alias="systemPrompt")
    conversation_history: list[GroqMessage] = Field(alias="conversationHistory")

    model_config = {"populate_by_name": True}


class MareUpdateInput(BaseModel):
    event: EvidenceEvent
    previous_state: Optional[SkillState] = Field(None, alias="previousState")
    recent_events_for_skill: list[EvidenceEvent] = Field(
        default_factory=list, alias="recentEventsForSkill"
    )

    model_config = {"populate_by_name": True}


class MareUpdateOutput(BaseModel):
    new_state: SkillState = Field(alias="newState")
    diagnostic: DiagnosticState

    model_config = {"populate_by_name": True}


class PrerequisiteInfo(BaseModel):
    skill_id: str = Field(alias="skillId")
    prerequisite_skill_ids: list[str] = Field(alias="prerequisiteSkillIds")
    prerequisite_masteries: Optional[dict[str, float]] = Field(
        None, alias="prerequisiteMasteries"
    )

    model_config = {"populate_by_name": True}
