"""Diagnostic rules — port of rules.ts."""
from __future__ import annotations

from typing import List

from mare.types_models import DiagnosticState, EvidenceEvent, SkillState


def compute_uncertainty(mastery: float) -> float:
    centered = 1 - abs(mastery - 0.5) * 2
    return max(0.0, min(1.0, centered))


def compute_confidence_gap(events: List[EvidenceEvent], mastery: float) -> float:
    confidences = [
        e.confidence for e in events if e.confidence is not None
    ]
    if not confidences:
        return 0.0
    avg_confidence = sum(confidences) / len(confidences)
    return abs(avg_confidence - mastery)


def detect_misconceptions(
    recent_events: List[EvidenceEvent],
    skill_state: SkillState,
) -> List[str]:
    tags: List[str] = []
    if not recent_events:
        return tags

    superficial_signals = [
        e
        for e in recent_events
        if e.correct == 1
        and (
            (e.time_to_answer_ms is not None and e.time_to_answer_ms < 2500)
            or (e.confidence is not None and e.confidence >= 0.85)
        )
    ]
    if (
        len(superficial_signals) >= 3
        and skill_state.mastery_probability < 0.75
    ):
        tags.append("superficial_correctness")

    error_counts: dict[str, int] = {}
    for e in recent_events:
        if e.correct == 0 and e.metadata and "error_code" in e.metadata:
            code = str(e.metadata["error_code"])
            error_counts[code] = error_counts.get(code, 0) + 1
    if any(c >= 3 for c in error_counts.values()):
        tags.append("persistent_misconception")

    last_five = recent_events[-5:]
    correct_in_last_five = [e for e in last_five if e.correct == 1]
    fast_correct_in_last_five = [
        e
        for e in correct_in_last_five
        if e.time_to_answer_ms is not None and e.time_to_answer_ms < 2000
    ]
    if (
        len(correct_in_last_five) >= 3
        and skill_state.mastery_probability < 0.6
        and len(fast_correct_in_last_five) >= 2
    ):
        tags.append("guessing_pattern")

    return tags


def build_diagnostic_state(
    skill_state: SkillState,
    recent_events: List[EvidenceEvent],
) -> DiagnosticState:
    mastery = skill_state.mastery_probability
    uncertainty = compute_uncertainty(mastery)
    misconception_tags = detect_misconceptions(recent_events, skill_state)
    confidence_gap = compute_confidence_gap(recent_events, mastery)

    return DiagnosticState(
        student_id=skill_state.student_id,
        skill_id=skill_state.skill_id,
        mastery_probability=mastery,
        uncertainty=uncertainty,
        misconception_tags=misconception_tags,
        confidence_gap=confidence_gap,
    )
