"""
Bayesian Knowledge Tracing — port of bkt.ts (pure functions).
"""
from __future__ import annotations

import logging
from typing import Optional

from mare.types_models import BktParameters, EvidenceEvent, SkillState

logger = logging.getLogger(__name__)

DEFAULT_BKT_PARAMS = BktParameters(
    p_l0=0.5,
    p_t=0.1,
    p_s=0.1,
    p_g=0.2,
    version="v1-fixed",
)


def clamp01(x: float) -> float:
    if x < 0:
        return 0.0
    if x > 1:
        return 1.0
    return x


def validate_bkt_params(params: BktParameters) -> None:
    if not 0 <= params.p_l0 <= 1:
        raise ValueError(f"Invalid pL0: {params.p_l0}")
    if not 0 <= params.p_t <= 1:
        raise ValueError(f"Invalid pT: {params.p_t}")
    if not 0 <= params.p_s <= 1:
        raise ValueError(f"Invalid pS: {params.p_s}")
    if not 0 <= params.p_g <= 1:
        raise ValueError(f"Invalid pG: {params.p_g}")
    if params.p_s + params.p_g > 1:
        raise ValueError(
            f"Invalid BKT params: pS ({params.p_s}) + pG ({params.p_g}) = "
            f"{params.p_s + params.p_g} exceeds 1.0"
        )


def validate_event(event: EvidenceEvent) -> None:
    if event.correct not in (0, 1):
        raise ValueError(f"Invalid event.correct: {event.correct} (must be 0 or 1)")
    if not event.student_id or not event.skill_id:
        raise ValueError("Missing studentId or skillId in event")
    if not event.timestamp:
        raise ValueError("Missing timestamp in event")


def posterior_given_correct(prior: float, params: BktParameters) -> float:
    p_s, p_g = params.p_s, params.p_g
    num = prior * (1 - p_s)
    den = num + (1 - prior) * p_g
    if den == 0:
        logger.warning(
            "[BKT] Degenerate case in posterior_given_correct: den=0 "
            "(prior=%s, pS=%s, pG=%s). Returning prior unchanged.",
            prior,
            p_s,
            p_g,
        )
        return prior
    return clamp01(num / den)


def posterior_given_incorrect(prior: float, params: BktParameters) -> float:
    p_s, p_g = params.p_s, params.p_g
    num = prior * p_s
    den = num + (1 - prior) * (1 - p_g)
    if den == 0:
        logger.warning(
            "[BKT] Degenerate case in posterior_given_incorrect: den=0 "
            "(prior=%s, pS=%s, pG=%s). Returning prior unchanged.",
            prior,
            p_s,
            p_g,
        )
        return prior
    return clamp01(num / den)


def apply_transition(posterior: float, params: BktParameters) -> float:
    return clamp01(posterior + (1 - posterior) * params.p_t)


def initial_skill_state(
    student_id: str,
    skill_id: str,
    params: BktParameters = DEFAULT_BKT_PARAMS,
) -> SkillState:
    validate_bkt_params(params)
    return SkillState(
        student_id=student_id,
        skill_id=skill_id,
        mastery_probability=params.p_l0,
        evidence_count=0,
        last_updated_at=None,
        params_version=params.version,
    )


def update_skill_state(
    previous: Optional[SkillState],
    event: EvidenceEvent,
    params: BktParameters = DEFAULT_BKT_PARAMS,
) -> SkillState:
    validate_event(event)
    validate_bkt_params(params)

    prior_state = previous or initial_skill_state(
        event.student_id, event.skill_id, params
    )

    if prior_state.params_version != params.version:
        logger.warning(
            "[BKT] Parameter version mismatch for student %s, skill %s: "
            "state has %s, updating with %s. Resetting to initial state.",
            event.student_id,
            event.skill_id,
            prior_state.params_version,
            params.version,
        )
        reset = initial_skill_state(event.student_id, event.skill_id, params)
        return reset.model_copy(
            update={
                "evidence_count": 1,
                "last_updated_at": event.timestamp,
            }
        )

    prior = prior_state.mastery_probability
    posterior = (
        posterior_given_correct(prior, params)
        if event.correct == 1
        else posterior_given_incorrect(prior, params)
    )
    next_mastery = apply_transition(posterior, params)

    return prior_state.model_copy(
        update={
            "mastery_probability": next_mastery,
            "evidence_count": prior_state.evidence_count + 1,
            "last_updated_at": event.timestamp,
            "params_version": params.version,
        }
    )


def is_mastered(state: SkillState, threshold: float = 0.95) -> bool:
    return state.mastery_probability >= threshold
