"""
Raw interaction → EvidenceEvent — merge of evidenceAdapter.ts + ARG toEvidenceEvent.
"""
from __future__ import annotations

import logging
from typing import Any, Callable, Dict, Optional, Union

from pydantic import BaseModel, Field

from mare.types_models import EvidenceEvent

logger = logging.getLogger(__name__)

ContentToSkillMapper = Union[Dict[str, str], Callable[[str], str]]


class RawInteraction(BaseModel):
    student_id: str = Field(alias="studentId")
    content_id: str = Field(alias="contentId")
    skill_id: Optional[str] = Field(None, alias="skillId")
    timestamp: float
    is_correct: bool = Field(alias="isCorrect")
    confidence: Optional[float] = None
    time_to_answer_ms: Optional[int] = Field(None, alias="timeToAnswerMs")
    error_code: Optional[str] = Field(None, alias="errorCode")
    subject: Optional[str] = None

    model_config = {"populate_by_name": True}


class MappingError(Exception):
    def __init__(
        self,
        reason: str,
        content_id: Optional[str] = None,
        context: Optional[str] = None,
    ):
        self.reason = reason
        self.content_id = content_id
        self.context = context
        super().__init__(f"{reason}: {context or ''}")


class ToEvidenceEventResult(BaseModel):
    success: bool
    event: Optional[EvidenceEvent] = None
    error: Optional[str] = None
    warning: Optional[str] = None


def _map_content_to_skill(mapper: ContentToSkillMapper, content_id: str) -> Optional[str]:
    if isinstance(mapper, dict):
        return mapper.get(content_id)
    return mapper(content_id)


def to_evidence_event(
    raw: RawInteraction,
    map_content_to_skill: ContentToSkillMapper,
) -> ToEvidenceEventResult:
    """Map a raw interaction to EvidenceEvent (TS + ARG validation merged)."""
    skill_id: Optional[str] = raw.skill_id
    if not skill_id:
        skill_id = _map_content_to_skill(map_content_to_skill, raw.content_id)
        if not skill_id:
            logger.error("No skill mapping for contentId: %s", raw.content_id)
            return ToEvidenceEventResult(
                success=False,
                error="mapping_failed",
            )

    if not isinstance(raw.timestamp, (int, float)) or raw.timestamp <= 0:
        return ToEvidenceEventResult(
            success=False,
            error="invalid_timestamp",
        )

    if raw.confidence is not None and (
        raw.confidence < 0 or raw.confidence > 1
    ):
        return ToEvidenceEventResult(
            success=False,
            error="invalid_confidence",
        )

    warning: Optional[str] = None
    if raw.time_to_answer_ms is not None and (
        raw.time_to_answer_ms < 0 or raw.time_to_answer_ms > 600_000
    ):
        warning = f"suspicious_timeToAnswerMs:{raw.time_to_answer_ms}"
        logger.warning("Suspicious timeToAnswer: %sms", raw.time_to_answer_ms)

    metadata: Optional[dict[str, Any]] = None
    if raw.error_code and raw.error_code.strip():
        metadata = {
            "error_code": raw.error_code.strip(),
        }
        if raw.subject:
            metadata["subject"] = raw.subject
    elif raw.subject:
        metadata = {"subject": raw.subject}

    event = EvidenceEvent(
        student_id=raw.student_id,
        skill_id=skill_id,
        timestamp=raw.timestamp,
        correct=1 if raw.is_correct else 0,
        confidence=raw.confidence,
        time_to_answer_ms=raw.time_to_answer_ms,
        metadata=metadata,
    )

    logger.debug(
        "Mapped interaction: %s/%s correct=%s",
        raw.student_id,
        skill_id,
        event.correct,
    )

    return ToEvidenceEventResult(
        success=True,
        event=event,
        warning=warning,
    )
